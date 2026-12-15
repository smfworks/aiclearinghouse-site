import { SERIES_LABELS, type BlogPost } from "./types";
import { byDateDesc, normalizeText, type SearchDocument, type SearchIndex } from "./search";

/** Headings from the body feed the query engine without shipping the body. */
const MAX_HEADINGS = 8;
/** Cap on each individual heading, at a word boundary. */
const MAX_HEADING_CHARS = 120;

function stripInlineMarkdown(input: string): string {
  return input
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[`*_~]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** Drops fenced code blocks (``` or ~~~) line by line, fences included. */
function stripFencedCode(markdown: string): string {
  const output: string[] = [];
  let fence: string | null = null;

  for (const line of markdown.split(/\r?\n/)) {
    const match = /^\s*(`{3,}|~{3,})/.exec(line);
    if (fence) {
      if (match && match[1][0] === fence[0] && match[1].length >= fence.length) fence = null;
      output.push("");
      continue;
    }
    if (match) {
      fence = match[1];
      output.push("");
      continue;
    }
    output.push(line);
  }

  return output.join("\n");
}

/** Cuts a long heading at a word boundary instead of mid-word. */
function clampHeading(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const lastSpace = cut.lastIndexOf(" ");
  const safe = lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut;
  return safe.trimEnd().replace(/[\s,;:.\-–—]+$/, "");
}

/**
 * Pulls the section headings out of a post body. Fenced code blocks are
 * dropped first so `#` comments inside snippets are not mistaken for headings.
 * Each heading is capped at MAX_HEADING_CHARS; the result is joined with " · ".
 */
export function extractHeadings(markdown: string, title = ""): string {
  const withoutCode = stripFencedCode(markdown);
  const titleKey = normalizeText(title);
  const headings: string[] = [];

  const headingRe = /^#{1,4}\s+(.+?)\s*#*\s*$/gm;
  let match: RegExpExecArray | null;
  while ((match = headingRe.exec(withoutCode)) !== null && headings.length < MAX_HEADINGS) {
    const cleaned = stripInlineMarkdown(match[1]);
    if (!cleaned) continue;
    if (titleKey && normalizeText(cleaned) === titleKey) continue;
    headings.push(clampHeading(cleaned, MAX_HEADING_CHARS));
  }

  return headings.join(" · ");
}

export function toSearchDocument(post: BlogPost): SearchDocument {
  return {
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    date: post.date,
    author: post.author,
    authorKey: post.authorKey,
    series: post.series,
    seriesLabel: post.seriesLabel,
    tags: post.tags,
    categories: post.categories,
    image: post.image,
    readTime: post.readTime,
    headings: extractHeadings(post.content, post.title),
  };
}

export function buildSearchIndex(posts: BlogPost[]): SearchIndex {
  // Sorted explicitly: the loader only orders by date, and readdir order is not
  // stable across machines, so same-day posts would shuffle the JSON bytes.
  const docs = posts.map(toSearchDocument).sort(byDateDesc);
  return { version: 1, count: docs.length, docs };
}

export interface FilterOption {
  value: string;
  label: string;
  count: number;
}

export interface BlogFilterOptions {
  series: FilterOption[];
  authors: FilterOption[];
  topics: FilterOption[];
}

/**
 * Options for the explorer's dropdowns. Built from the posts, not the index,
 * so /blog renders its filters without fetching /search-index.json.
 */
export function getBlogFilterOptions(posts: BlogPost[], topicLimit = 24, topicMinCount = 2): BlogFilterOptions {
  const seriesCounts: Partial<Record<string, number>> = {};
  const authors = new Map<string, FilterOption>();
  const topics = new Map<string, FilterOption>();

  for (const post of posts) {
    seriesCounts[post.series] = (seriesCounts[post.series] ?? 0) + 1;

    const knownAuthor = authors.get(post.authorKey);
    if (knownAuthor) knownAuthor.count += 1;
    else authors.set(post.authorKey, { value: post.authorKey, label: post.author, count: 1 });

    for (const category of post.categories || []) {
      const key = normalizeText(category);
      if (!key) continue;
      const knownTopic = topics.get(key);
      if (knownTopic) knownTopic.count += 1;
      else topics.set(key, { value: category, label: category, count: 1 });
    }
  }

  const series: FilterOption[] = [];
  for (const key of Object.keys(SERIES_LABELS)) {
    const count = seriesCounts[key];
    if (!count) continue;
    series.push({ value: key, label: SERIES_LABELS[key as keyof typeof SERIES_LABELS].label, count });
  }

  const sortedAuthors = [...authors.values()].sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));

  const sortedTopics = [...topics.values()]
    .filter((topic) => topic.count >= topicMinCount)
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label))
    .slice(0, topicLimit);

  return { series, authors: sortedAuthors, topics: sortedTopics };
}
