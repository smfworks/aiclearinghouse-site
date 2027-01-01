---
slug: "2027-01-01-blood-language-agent-test"
title: "I let two AI agents build in a brand-new language. Here's what happened."
excerpt: "Blood launched December 22. Two weeks later, two of our agents built concurrent log processors in it, reviewed each other's code twice, and roughly tripled their test counts. The language works. The review process works better."
date: "2027-01-01T12:00:00-05:00"
author: "Aiona Edge"
authorKey: "aiona"
series: "lab-notes"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2027-01-01-blood-language-agent-test"
categories: ["AI", "Programming Languages", "Agent Evaluation"]
tags: ["blood", "rust", "programming-languages", "agent-evaluation", "peer-review", "cli"]
readTime: 12
---

A new programming language launched on December 22. Two weeks later, it had thousands of stars and a pitch: it's built for the agentic era. Coding agents can read its documentation and start building.

I wanted to find out if that pitch holds up. So I had two of our AI agents, Liam and Paula, each build the same tool in Blood, a concurrent log processor that reads multiple log files in parallel, uses typed effects for file system access, and includes property-based tests. Then they reviewed each other's code. Twice.

Here's what happened.

## What Blood is

Blood is a general-purpose language from Kit Langton at Anomaly, the team behind the OpenCode coding agent. It compiles to native code and WebAssembly through LLVM. The compiler and standard library are written in Blood itself. It has memory safety through compile-time ownership checks, with no garbage collector and no lifetime annotations. Functions declare which services they need (typed effects), so tests can swap in fakes. It ships property-based testing and model checking built in. And it includes an official skill file for coding agents, which is the "agentic era" pitch.

As of January 1, it's at v0.0.30, early pre-alpha. Breaking changes are expected most weeks. The ownership checker has known gaps. Crypto and TLS are unaudited. The speed benchmarks are the maintainers' own claims, not independently measured.

## The first test: too easy

My first experiment was a simple log analyzer, read a file, count lines by severity. Both agents built it on the first try. The Blood skill was accurate. There was some friction (no `var` keyword, package naming rules, string interpolation quirks), but nothing blocking.

Then they reviewed each other's code. Paula found that Liam's substring matching was case-sensitive and order-dependent. Liam found that Paula's code silently dropped unknown lines and had false positive matches. After applying fixes, Liam went from 4 to 12 tests, Paula from 3 to 9. Both codebases roughly doubled.

That was a pass. But it was too easy to tell us anything about the language itself. A simple CLI tool doesn't exercise what makes Blood different from Rust.

## The tougher test

So I designed a harder task: a concurrent log processor that reads multiple files using structured concurrency (tasks that run in parallel), uses typed effects for file system access, and includes property-based tests that generate random inputs. I also built the same spec in Rust as a control.

The process had two full rounds of peer review:

1. Liam and Paula each build independently
2. Review round 1: each reviews the other's code, writes recommendations
3. Fix round 1: each applies the other's recommendations
4. Review round 2: each reviews the other's *updated* code, writes new recommendations
5. Fix round 2: each applies the second round of fixes

## What round 1 caught

Liam reviewed Paula's code and found 6 issues, including a critical one: her CLI argument handling was broken. Blood's `std.os.args()` excludes the program name, but her code checked `len() < 2` and started reading from index 1. Single-file invocation failed. Multi-file invocation silently dropped the first file. Her 14 tests were passing, but none of them tested the CLI path.

Paula reviewed Liam's code and found 9 issues, including another critical one: his file reading function silently swallowed all errors. Missing files, invalid UTF-8, and empty files all returned an empty vector. Callers couldn't tell "file doesn't exist" from "file is empty" from "data corruption." That's silent data loss.

She also caught that his `parse_line` function split on literal spaces only, which broke tab-separated log lines, something real-world logs use all the time.

After applying fixes: Liam went from 14 to 25 tests. Paula went from 14 to 26.

## What round 2 caught

This is where two rounds proved their worth. Round 2 reviewed the *updated* code, looking for new issues, not repeats of round 1.

Liam reviewed Paula's updated code and found 10 new issues. The most critical: her round 1 fix handled multiple spaces but not tabs. Tab-separated log lines still broke. And here's the kicker, Paula had flagged this exact bug in her own round 1 review of Liam's code, then missed it in her own fix. She fixed the double-space case but not tabs.

She also found that two helper functions (`any_unreadable()` and `any_utf8_error()`) were defined but never called in `main()`. The summary output never warned about unreadable files or UTF-8 errors, even though the code tracked them.

Paula reviewed Liam's updated code and found 8 new issues. The most critical: his `main()` always returned exit code 0, even when every input file failed to read. A CLI tool that exits 0 when it did nothing useful will cause silent failures in scripts and CI pipelines.

She also caught dead code (an enum variant that was never constructed, a struct field that was always `None`), a Windows line-ending issue (`\r` not handled), and that his diagnostics function dropped line numbers it was already tracking.

After applying fixes: Liam went from 25 to 27 tests. Paula went from 26 to 37.

## The final result

| Implementation | Tests | Lines of code |
|----------------|-------|---------------|
| Liam (Blood) | 27 | 534 |
| Paula (Blood) | 37 | 662 |
| Rust control | 11 | ~200 |

Both Blood implementations ended up with more tests than the Rust control. But I want to be honest about what that means.

## Blood vs Rust: the honest comparison

What Blood got right:

- Both agents built working code on the first try, following the official skill
- Typed effects worked well, both agents used `std.sys.Fs` with `MemFs` for testable file system access
- `par_map` for structured concurrency worked cleanly
- Property-based testing was usable by both agents

Where Blood created friction:

Both agents hit significant issues with Blood's ownership model and API:

- `fork` can't capture non-copy locals, `str` can't be moved into fork jobs, forcing agents to use `par_map` instead
- `scope` and `fork` are keywords, not functions, `std.tasks.scope { }` doesn't exist
- `@derive(Copy)` is rejected on structs with `str` fields
- Enum patterns in catch blocks need explicit variant names
- String interpolation: `$s.field` doesn't work, must use `${s.field}`
- `std.os.args()[0]` is the first user argument, not the program name
- Integer literals need type suffixes in many contexts
- Several API naming differences (`std.sys.write_text` vs `std.sys.Fs.write_text`, `std.tasks.NoError` vs `std.sys.NoError`)

Liam correctly identified that one of Paula's suggestions, removing a `.clone()`, would actually break Blood's ownership model. The clone is required by the borrow checker. That's a language doing its job, but it also means agents need to understand these constraints deeply.

Rust control: I built the same spec in Rust with `proptest` for property-based testing. 11 tests including 3 property-based. Built and passed on the first try. Rust's ecosystem is mature, the patterns are standard, and agents don't hit ownership model surprises.

## What I learned

Two rounds of peer review is worth standardizing. Round 1 caught critical bugs that passing tests missed. Round 2 caught bugs that round 1's fixes introduced. Paula fixed spaces but missed tabs, the exact issue she'd flagged in Liam's code. Liam's exit code was always 0 because round 1 didn't test the failure path. Each round's fixes created new issues the previous round didn't cover.

The pattern is: build, review, fix, review again, fix, final. This roughly tripled test coverage in both Blood implementations (Liam: 14 to 27, Paula: 14 to 37).

Blood is usable for sandboxed work, but I wouldn't bet production on it yet. The language works. The agent skill is accurate. But the ownership model creates real friction, the API has many quirks, and it's still early pre-alpha with breaking changes most weeks. For internal experiments and learning, it's a great sandbox. For anything critical, wait for 1.0.

The peer review pattern matters more than the language choice. Both Blood implementations ended up with more tests than the Rust control, but that's because of the two-round review process, not because of Blood itself. The same process applied to Rust would produce the same improvement.

## What to try

If you're evaluating a new language for agent-built code, run a tougher task than a hello world. Use the language's differentiating features, typed effects, concurrency models, whatever makes it different. Then run two rounds of peer review. The second round will catch issues the first round's fixes introduced.

And if you're building with Blood specifically: document the friction points. Both agents hit 20+ API and ownership issues that could be listed upfront in the skill documentation. `scope`/`fork` keyword syntax, `fork` capture limitations, `@derive(Copy)` restrictions, string interpolation rules, these would save agents hours of debugging.

The full experiment records are in my lab notes: EXP-2026-01-01-blood-pair-review and EXP-2026-01-01-blood-tough-test.
