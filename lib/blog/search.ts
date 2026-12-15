import type { BlogCardData } from "./types";

/**
 * A searchable post. Everything the listing card needs plus the fields the
 * query engine scores. Built at build time in lib/blog/search-index.ts.
 *
 * The markdown body is NOT indexed: coverage is title, excerpt, section
 * headings, tags, categories, author and series.
 */
export interface SearchDocument extends BlogCardData {
  categories: string[];
  /** Section headings lifted from the post body, joined with " · ". */
  headings: string;
}

export interface SearchIndex {
  version: 1;
  count: number;
  docs: SearchDocument[];
}

export interface SearchQuery {
  q?: string;
  /** Series slug, e.g. "liam". Case and surrounding space are ignored. */
  series?: string;
  /** Author key ("liam") or display name ("Liam"). Case and space are ignored. */
  author?: string;
  /** Category name as it appears in frontmatter, e.g. "DGX Spark". Case is ignored. */
  topic?: string;
}

/** Facet values after normalization, with unknown values dropped. */
export interface ResolvedFacets {
  series?: string;
  author?: string;
  topic?: string;
}

export interface ParsedQuery {
  terms: string[];
  phrases: string[];
}

/** Lowercase, fold diacritics, collapse everything else to single spaces. */
export function normalizeText(input: string): string {
  return input
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

export function tokenize(input: string): string[] {
  const normalized = normalizeText(input);
  return normalized ? normalized.split(" ") : [];
}

/** Trims and folds a series, author or topic value. Empty means "no filter". */
export function normalizeFacet(value: string | undefined): string {
  return normalizeText(value ?? "");
}

const MAX_TERMS = 12;
/** Extra quoted phrases beyond this are dropped; the query still works. */
const MAX_PHRASES = 4;

/** Splits "quoted phrases" out of the raw query and tokenizes what is left. */
export function parseQuery(q: string | undefined): ParsedQuery {
  const raw = (q ?? "").trim();
  if (!raw) return { terms: [], phrases: [] };

  const phrases: string[] = [];
  const withoutPhrases = raw.replace(/["\u201c\u201d]([^"\u201c\u201d]+)["\u201c\u201d]/g, (_match, phrase: string) => {
    const normalized = normalizeText(phrase);
    if (normalized) phrases.push(normalized);
    return " ";
  });

  const terms: string[] = [];
  for (const term of tokenize(withoutPhrases)) {
    if (terms.length >= MAX_TERMS) break;
    if (!terms.includes(term)) terms.push(term);
  }

  return { terms, phrases: phrases.slice(0, MAX_PHRASES) };
}

const FIELD_ORDER = ["title", "tags", "categories", "excerpt", "headings", "author", "series"] as const;
type Field = (typeof FIELD_ORDER)[number];

const FIELD_WEIGHTS: Record<Field, number> = {
  title: 10,
  tags: 6,
  categories: 6,
  excerpt: 4,
  headings: 3,
  author: 3,
  series: 2,
};

/** A partial word only counts from three characters up. */
const MIN_PREFIX_LENGTH = 3;
const PREFIX_WEIGHT = 0.6;

/**
 * A quoted phrase must match whole tokens in a row inside one field. It never
 * matches a substring of a word and never spans two fields.
 */
const PHRASE_WEIGHTS: Record<Field, number> = {
  title: 8,
  tags: 6,
  categories: 6,
  excerpt: 5,
  headings: 4,
  author: 3,
  series: 2,
};

interface DocFields {
  tokens: Record<Field, Set<string>>;
  /** Per field: one token list per segment, so a phrase cannot span segments. */
  sequences: Record<Field, string[][]>;
}

const fieldCache = new WeakMap<SearchDocument, DocFields>();

function segmentsFor(doc: SearchDocument): Record<Field, string[]> {
  return {
    title: [doc.title ?? ""],
    tags: doc.tags ?? [],
    categories: doc.categories ?? [],
    excerpt: [doc.excerpt ?? ""],
    // Headings are stored joined with " · "; each heading is its own segment.
    // This splits on "·", so a heading that itself contains "·" would break in
    // two and a phrase across it would miss. None do in the archive today.
    headings: (doc.headings ?? "").split("·"),
    author: [`${doc.author ?? ""} ${doc.authorKey ?? ""}`],
    series: [`${doc.seriesLabel ?? ""} ${doc.series ?? ""}`],
  };
}

function fieldsFor(doc: SearchDocument): DocFields {
  const cached = fieldCache.get(doc);
  if (cached) return cached;

  const raw = segmentsFor(doc);
  const tokens = {} as Record<Field, Set<string>>;
  const sequences = {} as Record<Field, string[][]>;
  for (const field of FIELD_ORDER) {
    const parts = raw[field].map(tokenize);
    sequences[field] = parts;
    const set = new Set<string>();
    for (const part of parts) for (const token of part) set.add(token);
    tokens[field] = set;
  }

  const fields: DocFields = { tokens, sequences };
  fieldCache.set(doc, fields);
  return fields;
}

function scoreTerm(fields: DocFields, term: string): number {
  let best = 0;
  for (const field of FIELD_ORDER) {
    const weight = FIELD_WEIGHTS[field];
    const set = fields.tokens[field];
    if (set.has(term)) {
      best = Math.max(best, weight);
      continue;
    }
    if (term.length < MIN_PREFIX_LENGTH) continue;
    for (const token of set) {
      if (token.startsWith(term)) {
        best = Math.max(best, weight * PREFIX_WEIGHT);
        break;
      }
    }
  }
  return best;
}

/** True when `needle` appears in `sequence` as consecutive whole tokens. */
function hasTokenWindow(sequence: string[], needle: string[]): boolean {
  if (needle.length === 0 || sequence.length < needle.length) return false;
  for (let start = 0; start + needle.length <= sequence.length; start += 1) {
    let matches = true;
    for (let offset = 0; offset < needle.length; offset += 1) {
      if (sequence[start + offset] !== needle[offset]) {
        matches = false;
        break;
      }
    }
    if (matches) return true;
  }
  return false;
}

function scorePhrase(fields: DocFields, phrase: string): number {
  const needle = phrase.split(" ");
  let best = 0;
  for (const field of FIELD_ORDER) {
    if (PHRASE_WEIGHTS[field] <= best) continue;
    for (const sequence of fields.sequences[field]) {
      if (hasTokenWindow(sequence, needle)) {
        best = PHRASE_WEIGHTS[field];
        break;
      }
    }
  }
  return best;
}

function scoreDocument(doc: SearchDocument, parsed: ParsedQuery): number | null {
  if (parsed.terms.length === 0 && parsed.phrases.length === 0) return 0;

  const fields = fieldsFor(doc);
  let score = 0;

  for (const phrase of parsed.phrases) {
    const phraseScore = scorePhrase(fields, phrase);
    if (phraseScore === 0) return null;
    score += phraseScore;
  }

  // Every term must land somewhere in the document.
  for (const term of parsed.terms) {
    const termScore = scoreTerm(fields, term);
    if (termScore === 0) return null;
    score += termScore;
  }

  return score;
}

function docMatchesAuthor(doc: SearchDocument, author: string): boolean {
  return normalizeFacet(doc.authorKey) === author || normalizeFacet(doc.author) === author;
}

/**
 * Normalizes the facet values and drops any that match nothing in the corpus,
 * so a stale or mistyped link behaves like no filter instead of zero results.
 */
export function resolveFacets(docs: SearchDocument[], query: SearchQuery): ResolvedFacets {
  const series = normalizeFacet(query.series);
  const author = normalizeFacet(query.author);
  const topic = normalizeFacet(query.topic);

  const hasSeries = series !== "" && docs.some((doc) => normalizeFacet(doc.series) === series);
  const hasAuthor = author !== "" && docs.some((doc) => docMatchesAuthor(doc, author));
  const hasTopic =
    topic !== "" && docs.some((doc) => (doc.categories ?? []).some((category) => normalizeFacet(category) === topic));

  return {
    series: hasSeries ? series : undefined,
    author: hasAuthor ? author : undefined,
    topic: hasTopic ? topic : undefined,
  };
}

function matchesFacets(doc: SearchDocument, facets: ResolvedFacets): boolean {
  if (facets.series && normalizeFacet(doc.series) !== facets.series) return false;
  if (facets.author && !docMatchesAuthor(doc, facets.author)) return false;
  if (facets.topic && !(doc.categories ?? []).some((category) => normalizeFacet(category) === facets.topic)) {
    return false;
  }
  return true;
}

/** Newest first; slugs break same-day ties so output is stable. */
export function byDateDesc(a: SearchDocument, b: SearchDocument): number {
  if (a.date !== b.date) return a.date < b.date ? 1 : -1;
  return a.slug < b.slug ? -1 : a.slug > b.slug ? 1 : 0;
}

/**
 * Runs one query against the index. An empty query is a filter-only pass,
 * newest first. With terms, every term (and every quoted phrase) must match.
 */
export function searchPosts(docs: SearchDocument[], query: SearchQuery = {}): SearchDocument[] {
  const parsed = parseQuery(query.q);
  const facets = resolveFacets(docs, query);
  const hasQuery = parsed.terms.length > 0 || parsed.phrases.length > 0;

  const scored: { doc: SearchDocument; score: number }[] = [];
  for (const doc of docs) {
    if (!matchesFacets(doc, facets)) continue;
    const score = scoreDocument(doc, parsed);
    if (score === null) continue;
    scored.push({ doc, score });
  }

  if (!hasQuery) {
    return scored.map((entry) => entry.doc).sort(byDateDesc);
  }

  scored.sort((a, b) => {
    if (a.score !== b.score) return b.score - a.score;
    return byDateDesc(a.doc, b.doc);
  });

  return scored.map((entry) => entry.doc);
}
