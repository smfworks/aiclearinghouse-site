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
  /** Series slug, e.g. "liam". */
  series?: string;
  /** Author key, e.g. "liam". */
  author?: string;
  /** Category name as it appears in frontmatter, e.g. "DGX Spark". */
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

const MAX_TERMS = 12;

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

  return { terms, phrases: phrases.slice(0, 4) };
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

const PHRASE_WEIGHTS: Partial<Record<Field, number>> = {
  title: 8,
  excerpt: 5,
  headings: 4,
};

interface DocFields {
  tokens: Record<Field, Set<string>>;
  text: Partial<Record<Field, string>>;
}

const fieldCache = new WeakMap<SearchDocument, DocFields>();

function fieldsFor(doc: SearchDocument): DocFields {
  const cached = fieldCache.get(doc);
  if (cached) return cached;

  const raw: Record<Field, string> = {
    title: doc.title ?? "",
    tags: (doc.tags ?? []).join(" "),
    categories: (doc.categories ?? []).join(" "),
    excerpt: doc.excerpt ?? "",
    headings: doc.headings ?? "",
    author: `${doc.author ?? ""} ${doc.authorKey ?? ""}`,
    series: `${doc.seriesLabel ?? ""} ${doc.series ?? ""}`,
  };

  const tokens = {} as Record<Field, Set<string>>;
  const text: Partial<Record<Field, string>> = {};
  for (const field of FIELD_ORDER) {
    tokens[field] = new Set(tokenize(raw[field]));
    if (PHRASE_WEIGHTS[field]) text[field] = normalizeText(raw[field]);
  }

  const fields: DocFields = { tokens, text };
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

function scorePhrase(fields: DocFields, phrase: string): number {
  let best = 0;
  for (const field of Object.keys(PHRASE_WEIGHTS) as Field[]) {
    const text = fields.text[field];
    if (text && text.includes(phrase)) best = Math.max(best, PHRASE_WEIGHTS[field] as number);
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

function matchesFacets(doc: SearchDocument, query: SearchQuery): boolean {
  if (query.series && doc.series !== query.series) return false;
  if (query.author && doc.authorKey !== query.author) return false;
  if (query.topic && !(doc.categories ?? []).some((c) => normalizeText(c) === normalizeText(query.topic!))) {
    return false;
  }
  return true;
}

/** Newest first; slugs break same-day ties so output is stable. */
function byDateDesc(a: SearchDocument, b: SearchDocument): number {
  if (a.date !== b.date) return a.date < b.date ? 1 : -1;
  return a.slug < b.slug ? -1 : a.slug > b.slug ? 1 : 0;
}

/**
 * Runs one query against the index. An empty query is a filter-only pass,
 * newest first. With terms, every term (and every quoted phrase) must match.
 */
export function searchPosts(docs: SearchDocument[], query: SearchQuery = {}): SearchDocument[] {
  const parsed = parseQuery(query.q);
  const hasQuery = parsed.terms.length > 0 || parsed.phrases.length > 0;

  const scored: { doc: SearchDocument; score: number }[] = [];
  for (const doc of docs) {
    if (!matchesFacets(doc, query)) continue;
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
