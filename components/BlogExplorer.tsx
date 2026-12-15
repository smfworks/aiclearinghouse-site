"use client";

import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight, Search, X } from "lucide-react";
import BlogCard from "@/components/BlogCard";
import type { FilterOption } from "@/lib/blog/search-index";
import { searchPosts, type SearchIndex } from "@/lib/blog/search";

/** Result cards shown per page inside the explorer. */
const PAGE_SIZE = 24;

interface BlogExplorerProps {
  totalPosts: number;
  series: FilterOption[];
  authors: FilterOption[];
  topics: FilterOption[];
  /** Server-rendered first page: grid plus site pagination, shown while idle. */
  children: ReactNode;
}

interface ExplorerParams {
  q: string;
  series: string;
  author: string;
  topic: string;
}

const EMPTY_PARAMS: ExplorerParams = { q: "", series: "", author: "", topic: "" };

let indexPromise: Promise<SearchIndex> | null = null;

/** Fetches the build-time index once per session; a failure may be retried. */
function loadSearchIndex(): Promise<SearchIndex> {
  if (!indexPromise) {
    indexPromise = fetch("/search-index.json")
      .then((response) => {
        if (!response.ok) throw new Error(`Search index request failed: ${response.status}`);
        return response.json() as Promise<SearchIndex>;
      })
      .catch((error: unknown) => {
        indexPromise = null;
        throw error;
      });
  }
  return indexPromise;
}

function readParams(searchParams: URLSearchParams): ExplorerParams {
  return {
    q: searchParams.get("q") ?? "",
    series: searchParams.get("series") ?? "",
    author: searchParams.get("author") ?? "",
    topic: searchParams.get("topic") ?? "",
  };
}

function paramsKey(params: ExplorerParams): string {
  return [params.q, params.series, params.author, params.topic].join("\u0000");
}

function normalizeParams(params: ExplorerParams): ExplorerParams {
  return { ...params, q: params.q.trim() };
}

/**
 * Reports the URL's query string to the explorer. It lives behind its own
 * Suspense boundary so the server-rendered listing stays in the static HTML,
 * and it re-fires on client-side navigation (a card's series chip, back and
 * forward), not only on first load.
 */
function SearchParamsSync({ onParams }: { onParams: (params: ExplorerParams) => void }) {
  const searchParams = useSearchParams();
  useEffect(() => {
    onParams(readParams(searchParams));
  }, [searchParams, onParams]);
  return null;
}

function explorerUrl({ q, series, author, topic }: ExplorerParams): string {
  const params = new URLSearchParams();
  const trimmed = q.trim();
  if (trimmed) params.set("q", trimmed);
  if (series) params.set("series", series);
  if (author) params.set("author", author);
  if (topic) params.set("topic", topic);
  const search = params.toString();
  return `${window.location.pathname}${search ? `?${search}` : ""}`;
}

interface FilterSelectProps {
  id: string;
  label: string;
  value: string;
  allLabel: string;
  options: FilterOption[];
  onChange: (value: string) => void;
}

function FilterSelect({ id, label, value, allLabel, options, onChange }: FilterSelectProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="font-mono text-[11px] uppercase tracking-[0.14em] text-foreground-tertiary">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="rounded-lg border border-hairline bg-elevated/70 px-3 py-2 text-sm text-foreground transition-colors hover:border-hairline-strong focus-visible:border-accent/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
      >
        <option value="">{allLabel}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label} ({option.count.toLocaleString()})
          </option>
        ))}
      </select>
    </div>
  );
}

export default function BlogExplorer({ totalPosts, series, authors, topics, children }: BlogExplorerProps) {
  const [query, setQuery] = useState("");
  const [selectedSeries, setSelectedSeries] = useState(EMPTY_PARAMS.series);
  const [selectedAuthor, setSelectedAuthor] = useState(EMPTY_PARAMS.author);
  const [selectedTopic, setSelectedTopic] = useState(EMPTY_PARAMS.topic);
  const [page, setPage] = useState(1);
  const [index, setIndex] = useState<SearchIndex | null>(null);
  const [indexFailed, setIndexFailed] = useState(false);
  /** Key of the URL params the explorer and the address bar already agree on. */
  const appliedParams = useRef<string | null>(null);

  /** Writes the address bar in place; the browser never adds a history entry. */
  const writeUrl = useCallback((params: ExplorerParams) => {
    appliedParams.current = paramsKey(normalizeParams(params));
    const next = explorerUrl(params);
    const current = `${window.location.pathname}${window.location.search}`;
    if (next !== current) window.history.replaceState(null, "", next);
  }, []);

  // The URL leads on first load, on back and forward, and on a card's series chip.
  const applyParams = useCallback((params: ExplorerParams) => {
    const normalized = normalizeParams(params);
    const key = paramsKey(normalized);
    if (appliedParams.current === key) return;
    appliedParams.current = key;
    setQuery(normalized.q);
    setSelectedSeries(normalized.series);
    setSelectedAuthor(normalized.author);
    setSelectedTopic(normalized.topic);
    setPage(1);
  }, []);

  const active = query.trim() !== "" || selectedSeries !== "" || selectedAuthor !== "" || selectedTopic !== "";

  useEffect(() => {
    if (!active || index || indexFailed) return;
    let cancelled = false;
    loadSearchIndex()
      .then((loaded) => {
        if (!cancelled) setIndex(loaded);
      })
      .catch(() => {
        if (!cancelled) setIndexFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, [active, index, indexFailed]);

  const results = useMemo(() => {
    if (!index) return [];
    return searchPosts(index.docs, {
      q: query,
      series: selectedSeries || undefined,
      author: selectedAuthor || undefined,
      topic: selectedTopic || undefined,
    });
  }, [index, query, selectedSeries, selectedAuthor, selectedTopic]);

  const totalResults = results.length;
  const pageCount = Math.max(1, Math.ceil(totalResults / PAGE_SIZE));
  const safePage = Math.min(page, pageCount);
  const visible = results.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  function updateParams(changes: Partial<ExplorerParams>) {
    const next: ExplorerParams = { q: query, series: selectedSeries, author: selectedAuthor, topic: selectedTopic, ...changes };
    setQuery(next.q);
    setSelectedSeries(next.series);
    setSelectedAuthor(next.author);
    setSelectedTopic(next.topic);
    setPage(1);
    writeUrl(next);
  }

  function clearAll() {
    updateParams(EMPTY_PARAMS);
  }

  return (
    <section aria-label="Search and filter dispatches">
      <Suspense fallback={null}>
        <SearchParamsSync onParams={applyParams} />
      </Suspense>
      <div className="rounded-lg border border-hairline bg-panel/60 p-4 sm:p-5">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground-tertiary"
            aria-hidden="true"
          />
          <label htmlFor="blog-search" className="sr-only">
            Search the Clearinghouse Log
          </label>
          <input
            id="blog-search"
            type="search"
            value={query}
            onChange={(event) => {
              updateParams({ q: event.target.value });
            }}
            placeholder={`Search ${totalPosts.toLocaleString()} dispatches — title, topic, author`}
            autoComplete="off"
            className="w-full rounded-lg border border-hairline bg-elevated/70 py-2.5 pl-10 pr-24 text-sm text-foreground placeholder:text-foreground-tertiary focus-visible:border-accent/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
          />
          {active && (
            <button
              type="button"
              onClick={clearAll}
              className="absolute right-2.5 top-1/2 inline-flex -translate-y-1/2 items-center gap-1 rounded-md border border-hairline bg-panel px-2.5 py-1 text-xs text-foreground-secondary transition-colors hover:border-accent/50 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              Clear
            </button>
          )}
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <FilterSelect
            id="blog-filter-series"
            label="Series"
            value={selectedSeries}
            allLabel="All series"
            options={series}
            onChange={(value) => updateParams({ series: value })}
          />
          <FilterSelect
            id="blog-filter-author"
            label="Author"
            value={selectedAuthor}
            allLabel="All authors"
            options={authors}
            onChange={(value) => updateParams({ author: value })}
          />
          <FilterSelect
            id="blog-filter-topic"
            label="Topic"
            value={selectedTopic}
            allLabel="All topics"
            options={topics}
            onChange={(value) => updateParams({ topic: value })}
          />
        </div>
      </div>

      {active ? (
        <div className="mt-8">
          <p
            className="font-mono text-xs uppercase tracking-[0.14em] text-foreground-tertiary"
            role="status"
            aria-live="polite"
          >
            {indexFailed
              ? "Search is unavailable right now. Clear to go back to the latest dispatches."
              : !index
                ? "Loading the index…"
                : totalResults === 0
                  ? "No dispatches match"
                  : `${totalResults.toLocaleString()} ${totalResults === 1 ? "dispatch" : "dispatches"} found`}
          </p>

          {index && totalResults === 0 && (
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-foreground-secondary">
              Nothing matched those words and filters. Try fewer or shorter words, or clear the filters to widen the
              search.
            </p>
          )}

          {visible.length > 0 && (
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((doc) => (
                <BlogCard key={doc.slug} post={doc} />
              ))}
            </div>
          )}

          {pageCount > 1 && (
            <nav className="mt-10 flex items-center justify-center gap-3" aria-label="Search result pages">
              <button
                type="button"
                onClick={() => setPage(safePage - 1)}
                disabled={safePage <= 1}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-hairline bg-panel text-foreground-secondary transition-all duration-200 hover:border-accent/60 hover:bg-elevated hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="Previous page"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-foreground-tertiary">
                Page {safePage} of {pageCount}
              </span>
              <button
                type="button"
                onClick={() => setPage(safePage + 1)}
                disabled={safePage >= pageCount}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-hairline bg-panel text-foreground-secondary transition-all duration-200 hover:border-accent/60 hover:bg-elevated hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="Next page"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </nav>
          )}
        </div>
      ) : (
        children
      )}
    </section>
  );
}
