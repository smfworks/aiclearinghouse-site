import { SERIES_LABELS, type BlogPost } from "./types";
import { normalizeText, type SearchDocument, type SearchIndex } from "./search";

/** Headings from the body feed the query engine without shipping the body. */
const MAX_HEADINGS = 8;
const MAX_HEADING_CHARS = 240;

function stripInlineMarkdown(input: string): string {
  return input
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[`*_~]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Pulls the section headings out of a post body. Fenced code blocks are
 * dropped first so `#` comments inside snippets are not mistaken for headings.
 */
export function extractHeadings(markdown: string, title = ""): string {
  const withoutCode = markdown.replace(/```[\s\S]*?```/g, "\n");
  const titleKey = normalizeText(title);
  const headings: string[] = [];

  const headingRe = /^#{1,4}\s+(.+?)\s*#*\s*$/gm;
  let match: RegExpExecArray | null;
  while ((match = headingRe.exec(withoutCode)) !== null && headings.length < MAX_HEADINGS) {
    const cleaned = stripInlineMarkdown(match[1]);
    if (!cleaned) continue;
    if (titleKey && normalizeText(cleaned) === titleKey) continue;
    headings.push(cleaned);
  }

  const joined = headings.join(" · ");
  return joined.length > MAX_HEADING_CHARS ? joined.slice(0, MAX_HEADING_CHARS).trimEnd() : joined;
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
  const docs = posts.map(toSearchDocument);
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
