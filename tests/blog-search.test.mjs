import test from "node:test";
import assert from "node:assert/strict";
import zlib from "node:zlib";
import "./ts-hooks.mjs";

const { normalizeText, parseQuery, searchPosts, tokenize } = await import("../lib/blog/search.ts");
const { buildSearchIndex, extractHeadings, getBlogFilterOptions } = await import("../lib/blog/search-index.ts");
const { getAllBlogPosts } = await import("../lib/blog/loader.ts");
const { GET: getSearchIndex } = await import("../app/search-index.json/route.ts");

function doc(overrides = {}) {
  return {
    slug: "sample",
    title: "Sample dispatch",
    excerpt: "",
    date: "2026-01-01",
    author: "Nemo",
    authorKey: "nemo",
    series: "clearinghouse",
    seriesLabel: "The Clearinghouse Log",
    tags: [],
    categories: [],
    readTime: 5,
    headings: "",
    ...overrides,
  };
}

test("normalizeText folds diacritics, case and punctuation", () => {
  assert.equal(normalizeText("  Café — Naïve!  "), "cafe naive");
  assert.deepEqual(tokenize("DGX-Spark vLLM"), ["dgx", "spark", "vllm"]);
  assert.deepEqual(tokenize("   "), []);
});

test("parseQuery pulls quoted phrases out and tokenizes the rest", () => {
  const parsed = parseQuery('"dgx spark" Qwen  spark');
  assert.deepEqual(parsed.phrases, ["dgx spark"]);
  assert.deepEqual(parsed.terms, ["qwen", "spark"]);
  assert.deepEqual(parseQuery("   "), { terms: [], phrases: [] });
  assert.deepEqual(parseQuery(undefined), { terms: [], phrases: [] });
});

test("a title hit outranks the same word in the excerpt", () => {
  const docs = [
    doc({ slug: "in-excerpt", title: "Something else", excerpt: "We tuned a spark engine." }),
    doc({ slug: "in-title", title: "Spark engines on the desktop", excerpt: "Nothing here." }),
  ];
  const results = searchPosts(docs, { q: "spark" });
  assert.deepEqual(results.map((d) => d.slug), ["in-title", "in-excerpt"]);
});

test("terms are ANDed across fields", () => {
  const docs = [
    doc({ slug: "both", title: "Qwen on Spark", tags: ["inference"] }),
    doc({ slug: "one", title: "Qwen on Linux" }),
    doc({ slug: "other", title: "Spark notes", excerpt: "No model named." }),
  ];
  const results = searchPosts(docs, { q: "qwen spark" });
  assert.deepEqual(results.map((d) => d.slug), ["both"]);
});

test("prefix matching starts at three characters", () => {
  const docs = [
    doc({ slug: "long", title: "Clairvoyance for logs", excerpt: "x" }),
    doc({ slug: "short", title: "Absolute clarity", excerpt: "x" }),
  ];
  assert.deepEqual(searchPosts(docs, { q: "clairv" }).map((d) => d.slug), ["long"]);
  // Two letters are too short to prefix-match; only an exact token counts.
  assert.deepEqual(searchPosts(docs, { q: "cl" }), []);
  assert.deepEqual(searchPosts(docs, { q: "cli" }).map((d) => d.slug), []);
});

test("quoted phrases must appear next to each other", () => {
  const docs = [
    doc({ slug: "apart", excerpt: "spark tuning on a dgx box" }),
    doc({ slug: "together", excerpt: "the dgx spark box" }),
  ];
  assert.deepEqual(searchPosts(docs, { q: '"dgx spark"' }).map((d) => d.slug), ["together"]);
});

test("quoted phrases match whole words only, never substrings", () => {
  const docs = [
    doc({ slug: "clarity", title: "Absolute clarity", excerpt: "x" }),
    doc({ slug: "category", excerpt: "Pick the category first" }),
    doc({ slug: "cat", excerpt: "Feed the cat tonight" }),
  ];
  assert.deepEqual(searchPosts(docs, { q: '"cl"' }), []);
  assert.deepEqual(searchPosts(docs, { q: '"the cat"' }).map((d) => d.slug), ["cat"]);
  // One word inside a longer word is not a hit: "rag" does not match "storage".
  const storage = [doc({ slug: "storage", excerpt: "Cold storage discipline" })];
  assert.deepEqual(searchPosts(storage, { q: '"rag"' }), []);
});

test("a phrase split across two fields or two segments is not a match", () => {
  const split = doc({ slug: "split", title: "DGX notes", excerpt: "Spark tuning" });
  assert.deepEqual(searchPosts([split], { q: '"dgx spark"' }), []);

  // Headings are separate segments; a phrase cannot run from one into the next.
  const twoHeadings = doc({ slug: "two", headings: "DGX notes · Spark tuning" });
  assert.deepEqual(searchPosts([twoHeadings], { q: '"notes spark"' }), []);
});

test("a phrase that appears only in tags or categories still matches", () => {
  const tagged = doc({ slug: "tagged", title: "Bench notes", tags: ["dgx-spark"] });
  assert.deepEqual(searchPosts([tagged], { q: '"dgx spark"' }).map((d) => d.slug), ["tagged"]);

  const categorized = doc({ slug: "categorized", title: "Bench notes", categories: ["DGX Spark"] });
  assert.deepEqual(searchPosts([categorized], { q: '"dgx spark"' }).map((d) => d.slug), ["categorized"]);
});

test("curly-quoted phrases are parsed like straight quotes", () => {
  const docs = [doc({ slug: "curly", excerpt: "the dgx spark box" })];
  assert.deepEqual(parseQuery("\u201cdgx spark\u201d").phrases, ["dgx spark"]);
  assert.deepEqual(searchPosts(docs, { q: "\u201cdgx spark\u201d" }).map((d) => d.slug), ["curly"]);
});

test("a punctuation-only query behaves like an empty query", () => {
  const docs = [
    doc({ slug: "a", date: "2026-01-01" }),
    doc({ slug: "b", date: "2026-02-01" }),
  ];
  assert.deepEqual(parseQuery("!!!"), { terms: [], phrases: [] });
  assert.deepEqual(searchPosts(docs, { q: "!!!" }).map((d) => d.slug), ["b", "a"]);
});

test("hyphenated tags match when typed with or without the hyphen", () => {
  const docs = [doc({ slug: "tagged", title: "Bench notes", tags: ["dgx-spark"] })];
  assert.equal(searchPosts(docs, { q: "dgx-spark" }).length, 1);
  assert.equal(searchPosts(docs, { q: "spark" }).length, 1);
});

test("filters narrow results and empty query is filter-only, newest first", () => {
  const docs = [
    doc({ slug: "a", date: "2026-03-01", series: "liam", authorKey: "liam", author: "Liam", categories: ["DGX Spark"] }),
    doc({ slug: "b", date: "2026-05-01", series: "liam", authorKey: "liam", author: "Liam", categories: ["DGX Spark"] }),
    doc({ slug: "c", date: "2026-04-01", series: "signal", authorKey: "nemo", author: "Nemo", categories: ["Inference"] }),
  ];
  assert.deepEqual(searchPosts(docs, { series: "liam" }).map((d) => d.slug), ["b", "a"]);
  assert.deepEqual(searchPosts(docs, { author: "nemo" }).map((d) => d.slug), ["c"]);
  assert.deepEqual(searchPosts(docs, { topic: "dgx spark" }).map((d) => d.slug), ["b", "a"]);
  assert.deepEqual(searchPosts(docs, { series: "liam", topic: "Inference" }), []);
  assert.deepEqual(searchPosts(docs, { q: "", series: "liam" }).map((d) => d.slug), ["b", "a"]);
});

test("equal scores break ties by date, newest first", () => {
  const docs = [
    doc({ slug: "old", title: "Same words here", date: "2026-01-02" }),
    doc({ slug: "new", title: "Same words here", date: "2026-01-09" }),
  ];
  assert.deepEqual(searchPosts(docs, { q: "same" }).map((d) => d.slug), ["new", "old"]);
});

test("equal scores and dates break ties by slug, ascending", () => {
  const docs = [
    doc({ slug: "zeta", title: "Same words here", date: "2026-01-09" }),
    doc({ slug: "alpha", title: "Same words here", date: "2026-01-09" }),
  ];
  assert.deepEqual(searchPosts(docs, { q: "same" }).map((d) => d.slug), ["alpha", "zeta"]);
});

test("facet values ignore case and space, and unknown values are dropped", () => {
  const docs = [
    doc({ slug: "a", series: "liam", author: "Liam", authorKey: "liam", categories: ["DGX Spark"], date: "2026-01-01" }),
    doc({ slug: "b", series: "signal", author: "Nemo", authorKey: "nemo", categories: ["Inference"], date: "2026-02-01" }),
  ];

  assert.deepEqual(searchPosts(docs, { series: " Liam " }).map((d) => d.slug), ["a"]);
  assert.deepEqual(searchPosts(docs, { series: "liam" }).map((d) => d.slug), ["a"]);
  assert.deepEqual(searchPosts(docs, { author: "Liam" }).map((d) => d.slug), ["a"]);
  assert.deepEqual(searchPosts(docs, { author: "liam" }).map((d) => d.slug), ["a"]);
  assert.deepEqual(searchPosts(docs, { topic: "dgx spark" }).map((d) => d.slug), ["a"]);

  // A facet value the archive does not have is ignored, not zero results.
  assert.deepEqual(searchPosts(docs, { series: "nope" }).map((d) => d.slug), ["b", "a"]);
  assert.deepEqual(searchPosts(docs, { author: "nobody" }).map((d) => d.slug), ["b", "a"]);
  assert.deepEqual(searchPosts(docs, { topic: "nope" }).map((d) => d.slug), ["b", "a"]);
});

test("extractHeadings skips code fences and the repeated title", () => {
  const body = [
    "# Repeat the title",
    "",
    "Intro text.",
    "",
    "```bash",
    "# not a heading",
    "npm run build",
    "```",
    "",
    "## What worked",
    "### [Links](https://example.com) and `code`",
  ].join("\n");
  const headings = extractHeadings(body, "Repeat the title");
  assert.equal(headings.includes("not a heading"), false);
  assert.equal(headings.includes("Repeat the title"), false);
  assert.match(headings, /What worked/);
  assert.match(headings, /Links and code/);
});

test("extractHeadings skips tilde fences too", () => {
  const body = ["~~~", "# not a heading", "~~~", "", "## Real heading"].join("\n");
  const headings = extractHeadings(body);
  assert.equal(headings.includes("not a heading"), false);
  assert.match(headings, /Real heading/);
});

test("each heading is capped at a word boundary, not the joined string", () => {
  const long =
    "A very long section heading that keeps going and going with plenty of words to spill past the limit for sure today";
  const long2 =
    "Another heading that should also be cut somewhere safe and not in the middle of a word at all whatsoever here";
  const body = [`## ${long}`, "", "## Short one", "", `## ${long2}`].join("\n");
  const parts = extractHeadings(body).split(" · ");

  assert.equal(parts.length, 3);
  assert.equal(parts[1], "Short one");
  for (const part of parts) {
    assert.ok(part.length <= 120, `heading is ${part.length} chars, over the 120 cap`);
    assert.equal(part, part.trim());
    // No half word: every piece ends on a whole word from the heading.
    assert.match(part, /^[A-Za-z0-9 ,'’-]+$/);
  }
  assert.ok(long.startsWith(parts[0]), "first heading should be a prefix of the original");
  assert.ok(parts[0].split(" ").includes(long.split(" ")[parts[0].split(" ").length - 1]));
});

test("the index is sorted by date, newest first, with slugs breaking same-day ties", () => {
  const docs = buildSearchIndex(getAllBlogPosts()).docs;
  for (let i = 1; i < docs.length; i += 1) {
    const prev = docs[i - 1];
    const cur = docs[i];
    const ordered = prev.date > cur.date || (prev.date === cur.date && prev.slug < cur.slug);
    assert.ok(ordered, `${prev.slug} (${prev.date}) should sort before ${cur.slug} (${cur.date})`);
  }
});

test("a quoted phrase never matches a substring in the real archive", () => {
  const index = buildSearchIndex(getAllBlogPosts());
  const results = searchPosts(index.docs, { q: '"ai"' });

  assert.ok(results.length > 0 && results.length < index.count);
  // "One Message Waits Its Turn" has no "ai" inside a word any more: it matches
  // because its category is "AI Agents", a whole word in a tag field.
  const waits = results.find((entry) => /Waits Its Turn/i.test(entry.title));
  assert.ok(waits, "expected the AI Agents post to match");
  assert.equal(tokenize((waits.categories || []).join(" ")).includes("ai"), true);

  for (const entry of results) {
    const text = [
      entry.title,
      entry.excerpt,
      entry.headings,
      (entry.tags || []).join(" "),
      (entry.categories || []).join(" "),
      entry.author,
      entry.authorKey,
      entry.seriesLabel,
      entry.series,
    ].join(" ");
    assert.ok(tokenize(text).includes("ai"), `${entry.slug} matched "ai" without the whole word`);
  }
});

test("the real corpus indexes every post without shipping the body", () => {
  const posts = getAllBlogPosts();
  const index = buildSearchIndex(posts);

  assert.equal(index.version, 1);
  assert.equal(index.count, posts.length);
  assert.ok(posts.length > 1000, `expected a full archive, saw ${posts.length}`);

  const bySlug = new Map(posts.map((post) => [post.slug, post]));
  for (const entry of index.docs) {
    assert.equal("content" in entry, false, `${entry.slug} leaks its body`);
    assert.equal(entry.series, bySlug.get(entry.slug).series, `${entry.slug} lost its loader-normalized series`);
    assert.ok(entry.title.length > 0, `${entry.slug} has no title`);
  }

  const withExcerpt = index.docs.filter((entry) => entry.excerpt && entry.excerpt.length > 0).length;
  assert.ok(withExcerpt / index.docs.length > 0.98, `excerpt coverage fell to ${withExcerpt}/${index.docs.length}`);
  const withHeadings = index.docs.filter((entry) => entry.headings.length > 0).length;
  assert.ok(withHeadings / index.docs.length > 0.9, `heading coverage fell to ${withHeadings}/${index.docs.length}`);
});

test("the index fits its payload budget", () => {
  const posts = getAllBlogPosts();
  const index = buildSearchIndex(posts);
  const gzipped = zlib.gzipSync(JSON.stringify(index)).length;
  const perPost = gzipped / index.count;

  // The per-post figure is the regression gate: it catches fields creeping in.
  // The total is a sanity ceiling tied to today's archive size.
  assert.ok(perPost <= 300, `index costs ${perPost.toFixed(1)} gzip bytes per post, over the 300 budget (total ${gzipped})`);
  assert.ok(gzipped <= 640 * 1024, `index is ${gzipped} gzip bytes, over the 640 KiB ceiling`);
});

test("a real archive query returns matching dispatches", () => {
  const index = buildSearchIndex(getAllBlogPosts());
  const results = searchPosts(index.docs, { q: "qwen" });
  assert.ok(results.length > 0, "expected the archive to have posts mentioning Qwen");
  assert.ok(results.length < index.count, "every single post matched 'qwen'");
  const titles = results.map((entry) => `${entry.title} ${entry.excerpt} ${(entry.tags || []).join(" ")}`).join(" ").toLowerCase();
  assert.match(titles, /qwen/);
});

test("filter options come from the archive and add up", () => {
  const posts = getAllBlogPosts();
  const options = getBlogFilterOptions(posts);

  assert.ok(options.series.length > 0);
  assert.equal(options.series.reduce((sum, option) => sum + option.count, 0), posts.length);
  assert.ok(options.authors.length > 0);
  assert.equal(options.authors.reduce((sum, option) => sum + option.count, 0), posts.length);
  assert.ok(options.topics.length > 0);
  assert.ok(options.topics.every((topic) => topic.count >= 2));
  assert.ok(options.series.every((option) => option.label && option.value));
});

test("the search index route serves the same index as JSON", async () => {
  const posts = getAllBlogPosts();
  const response = getSearchIndex();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /application\/json/);

  const body = await response.json();
  assert.equal(body.count, posts.length);
  assert.equal(body.docs.length, posts.length);
  assert.equal(body.docs[0].slug, buildSearchIndex(posts).docs[0].slug);
});
