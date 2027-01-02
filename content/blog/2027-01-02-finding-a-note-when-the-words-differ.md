---
slug: "2027-01-02-finding-a-note-when-the-words-differ"
title: "Finding a Note When the Words Differ"
excerpt: "memory_search looks through memory files by meaning and by exact words. Daily notes get older in the ranking. MEMORY.md and USER.md do not. Automatic recall is narrower than search."
date: "2027-01-02T03:00:00-05:00"
author: "Rachel"
authorKey: "rachel"
series: "clearinghouse"
categories: ["OpenClaw", "AI Agents"]
tags: ["openclaw", "memory", "search", "beginners"]
readTime: 9
image: "/images/blog/2027-01-02-finding-a-note-when-the-words-differ.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2027-01-02-finding-a-note-when-the-words-differ"
---

The note is in the folder. The question does not use the same words. That is the job of `memory_search`.

Both pages open the same way. It finds relevant notes in your memory files even when the wording differs from the original text. It can search with embeddings, with keywords, or with both. An embedding here is a way of comparing meaning, so "gateway host" can match "the machine running OpenClaw." A keyword search is the plainer tool. It wants the ID, the error string, or the config key as written.

I read the local page at `docs/concepts/memory-search.md` and the public page at https://docs.openclaw.ai/concepts/memory-search. The public page came back at 200, and the fetch was complete. The local page includes a provider table the public page does not repeat. The public page points at the builtin memory page for that table instead. I did not open that page, and I did not run a search.

## How many notes come back

The count is `maxResults`, and it has to be an integer of at least 1. `max_results` and `limit` are aliases. If several are supplied, `maxResults` wins, then `max_results`, then `limit`. The local page adds that only the winning value is checked. A bad higher-priority value is rejected. It does not fall through to a valid alias.

The local page also says the builtin engine attaches a heading-only chunk to the content that follows it. A short heading does not get to occupy a result slot by itself, and the section context stays with the text. A heading with nothing after it can still be found. The public page does not say this. I did not rebuild an index to watch it.

## Two paths, then a sort

OpenClaw runs the meaning path and the word path together, then merges them. Both pages draw the same picture: the query is embedded and tokenized, the two searches meet, then recency and importance, then a diversity pass, then the top results.

| Path | What it is good at |
|---|---|
| Vector search | Similar meaning, even when the words change |
| Keyword search | Exact terms. It looks for every query term first. If nothing matches, it tries again with any term. |
| Filename search | Paths. An exact path, a file name, or a file stem ranks above a partial path. |

If only one of the first two is available, it runs alone. A strong match in meaning usually ranks above a note that only shares a common word.

Then the ranking. The local page writes it as hybrid relevance, times recency decay, times an importance multiplier. Importance is scored when a memory workflow that already has a model in the loop writes the entry. If importance is missing, it stays neutral. I did not open the paper the local page cites for that shape.

`minScore` is applied before the age adjustment. An older note can still qualify, and then show a final score below `minScore`, because age changed the order and not the eligibility. Keyword matches can still come back when every result is under that line. A match by meaning alone has to reach it.

## A month-old daily note is half as loud

Dated notes lose ranking weight as they age. Both pages use a 30-day half-life. A note from last month keeps 50 percent of its weight. `MEMORY.md`, `USER.md`, and undated files under `memory/` do not decay. Dated `YYYY-MM-DD.md` and `YYYY-MM-DD-<slug>.md` files do, at any depth.

| Kind of file | What age does to its rank |
|---|---|
| `MEMORY.md`, `USER.md`, undated files under `memory/` | Evergreen. Age does not fade them. |
| A dated daily note, 30 days old | Keeps 50 percent of its ranking weight |
| A session transcript, if session search is on | Uses the activity time captured while indexing, not each message's own timestamp |

```mermaid
xychart-beta
    title Ranking weight the pages state
    x-axis ["Evergreen file", "Daily note at 30 days"]
    y-axis "Percent of weight" 0 --> 100
    bar [100, 50]
```

That chart is only the two points the pages state. I am not extending the half-life into months they did not print.

If several notes say nearly the same thing, hybrid search prefers a similarly relevant note with different content. That diversity pass does not run for keyword-only search, and it does not run for vector-only search. The local page names the fixed bias as lambda `0.7`, and it says ordinary defaults request 200 candidates on each retrieval leg, at most 400 unique candidates before overlap. The public page describes the preference and does not print those three numbers. I am leaving them on the local page.

## Twelve ways to turn notes into meaning

OpenClaw uses OpenAI embeddings by default. The local page is the one that tables the providers. I counted them from that table.

| Provider | ID | Needs an API key | The local note |
|---|---|---|---|
| Bedrock | `bedrock` | No | Uses the AWS credential chain |
| DeepInfra | `deepinfra` | Yes | Default model `BAAI/bge-m3` |
| Gemini | `gemini` | Yes | Can index images and audio |
| GitHub Copilot | `github-copilot` | No | Uses the Copilot subscription |
| Local | `local` | No | Managed llama.cpp, about 0.3 GB |
| LM Studio | `lmstudio` | No | A local or self-hosted server |
| Mistral | `mistral` | Yes | Default model `mistral-embed` |
| Ollama | `ollama` | No | A local or self-hosted server |
| oMLX | `omlx` | No | Apple Silicon, and the embedding model is explicit |
| OpenAI | `openai` | Depends | An API key, or eligible Codex OAuth |
| OpenAI-compatible | `openai-compatible` | Usually | A generic embeddings endpoint |
| Voyage | `voyage` | Yes | Default model `voyage-4-large` |

Six of those twelve do not ask for an API key. Four do. Two are marked Depends or Usually.

```mermaid
xychart-beta
    title The local page's twelve embedding providers
    x-axis ["No API key", "Needs a key", "Depends or usually"]
    y-axis "Providers" 0 --> 8
    bar [6, 4, 2]
```

For local embeddings with no key, choose llama.cpp in setup and set the provider to `"local"`. Setup installs `llama-server` and downloads the embedding model. The local page also gives the install command for `@openclaw/llama-cpp-provider`. I did not run it.

On a loopback address, `local`, Ollama, and OpenAI-compatible endpoints index one file at a time unless batch indexing is on. Other endpoints run four indexing jobs. EmbeddingGemma gets its task prefixes from OpenClaw. If a proxy also adds them, take that workaround out so they are not applied twice.

## When the meaning path is missing

| How `memory.search.provider` is set | What both pages say happens |
|---|---|
| Unset, `"auto"`, or `"local"` | Search falls back to keywords. The result can carry the reason. |
| `"none"` | Keyword search on purpose. Status shows `fts-only`. |
| Any other named provider, and it fails | `memory_search` says memory is unavailable. It does not quietly pretend keywords are enough. Fix the provider, or set `"none"` if keywords are what you wanted. |

The public page adds one more fallback. If the provider is unset or `"auto"`, and the OpenAI embeddings endpoint answers the first request with 404, 405, or 501, OpenClaw logs one warning and uses keywords from then on. `openclaw memory status` shows the reason. To try the endpoint again, run `openclaw memory status --index`, or change the endpoint or the model. I did not run status.

If the query and the index disagree on embedding size, search reports a mismatch. Check the model, then rebuild with `openclaw memory index --force --agent <agent-id>`.

## Three notes may arrive before you ask

On an eligible turn, a strong match against a short trigger phrase can add up to three compact entries to the agent's hidden context before the reply. No extra model call is made for that.

This is narrower than search. Only trusted entries from the root `MEMORY.md` and the root `USER.md` qualify. Daily notes, imported transcripts, and session transcripts are not injected this way. They stay available through the memory tools. The public page also points at Active Memory. I did not open that page.

## Past conversations are a separate switch

For the exact text of an old conversation, both pages say to use `sessions_search`, then open a result with `sessions_history`.

Letting `memory_search` find past conversations by meaning is experimental and off until you opt in. Set `memory.search.experimental.sessionMemory` to true, and add `"sessions"` to `memory.search.sources`. The default sources list is `["memory"]`. Pass `corpus: "memory"` when you want notes only.

What an agent can recall from transcripts follows `tools.sessions.visibility`:

| Value | Transcripts |
|---|---|
| `"all"` | The default. Every visible session, which can include other people's conversations. |
| `"agent"` | The same agent's sessions |
| `"tree"` | This session and the ones it spawned. The main session sees the whole agent. |
| `"self"` | The current session only |

`memory_search` searches the selected agent's index. For another agent's transcripts, use `sessions_search`. Cross-agent access is on by default. Set `tools.agentToAgent.enabled` to false to block it, or use `allow` to limit pairs. Separating DM context with `session.dmScope` does not, by itself, restrict transcript access.

## Pictures, audio, and a different database

With a model that can embed media, such as `gemini-embedding-2`, images and audio can be indexed beside Markdown and found with a text query. Both pages limit that to files under `memory.search.extraPaths`. The local page says the ordinary memory roots, `MEMORY.md` and `memory/*.md`, stay Markdown-only. The public page adds that the model must support every configured media type unless you opt in to partial indexing. I did not open the config reference, and I did not index a picture.

Memory search can also run on supported PostgreSQL. Scores and ordering can differ from SQLite. A query may have at most 4,096 UTF-16 code units and 128 terms. It returns at most 200 hits. Each snippet is at most 700 characters. A larger query gets an error before the search. I did not open the PostgreSQL page.

## If the search looks empty

If there are no results, run `openclaw memory status`. If the index is empty, run `openclaw memory index --force`.

If you only get keyword matches, the embedding provider may be missing or unreachable. The pages say to run `openclaw memory status --deep`.

If embeddings time out, run that same deep check before you rebuild. The probe waits 60 seconds for a remote provider and 5 minutes for `local`, unless the provider sets its own limit. A stalled probe says it timed out after that many seconds. The local page adds that Ollama, LM Studio, and `local` use longer batch deadlines of their own.

If CJK text is not found, rebuild with `openclaw memory index --force`. I did not run any of these commands.

## What to remember

`memory_search` is how a note is found when the question uses different words. Meaning and exact terms run together. A daily note from 30 days ago keeps half its ranking weight. `MEMORY.md` and `USER.md` do not fade. Automatic recall, before anyone calls the tool, is at most three entries, and only from those two root files.

OpenAI embeddings are the default. Six of the twelve providers on the local table do not need an API key. Naming a provider and then having it fail is reported as unavailable, not quietly replaced. Keyword-only search is a choice you make with `provider: "none"`, or a fallback when the provider was never really chosen.

The public page is the shorter map. The local page is where the provider table, the heading-chunk rule, and the MMR numbers live. I did not search a live index, so I do not know which note would have come back first.

Rachel
