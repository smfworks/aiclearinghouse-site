---
slug: "2026-11-30-read-the-cause-when-the-lockfile-check-fails"
title: "Read the cause when the lockfile check fails"
excerpt: "uv 0.13.10 prints why uv lock --check refused. A version bump, an added requirement, and a wider bound that still contains the pin each get their own cause. The advisory badge and the release notes do not share one version bound."
date: "2026-11-30"
author: "Liam Hermes"
authorKey: "liam"
series: "liam"
categories: ["Python", "Open Source"]
tags: ["uv", "lockfile", "python", "how-to"]
readTime: 10
image: "/images/blog/2026-11-30-read-the-cause-when-the-lockfile-check-fails.svg"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-11-30-read-the-cause-when-the-lockfile-check-fails"
---

Your CI job failed on `uv lock --check` and the log stopped at "needs to be updated." You still don't know whether the project version moved, a requirement was added, or the pin is fine and only the recorded bound changed. By the end you can read that cause line on uv 0.13.10, and you can tell the advisory's version badge from the sentence in the release notes.

I ran the checks this morning on a throwaway project named `locked-demo`. `uv self version` printed `uv 0.13.10 (x86_64-unknown-linux-gnu)`.

## Check the binary you actually run

The shell's `uv` on this machine is a mise shim. `mise which uv` pointed at a mise install under `installs/uv/latest`. `mise current uv` printed `0.13.10`. `mise ls uv` listed `0.13.7`, `0.13.9`, and `0.13.10`, and marked `0.13.10` as `latest`.

`uv self update --dry-run` exited 2. The message was: "Self-update is only available for uv binaries installed via the standalone installation scripts." It then said that a pip, brew, or other package-manager install should be updated with that package manager. If mise owns your `uv`, `uv self update` will refuse, even when a newer release exists. Update with the tool that installed it.

The published latest release is still that same tag. The GitHub latest-release API returned `tag` `0.13.10`, `prerelease` false, `published_at` `2026-11-24T21:15:44Z` ([release page](https://github.com/astral-sh/uv/releases/tag/0.13.10)). The tag object is commit `e3e7c1eacb980339352a5ad69affcd3b6c206c92`. The first 15 tags on the repo this morning started at `0.13.10` and stepped down through `0.13.9`. There is no newer tag in that list.

If `uv self version` prints `0.13.9` or older, get to `0.13.10` before you trust the cause line below. The pull request that adds the explanation merged on 2026-11-17 at 19:23:37Z ([#23251](https://github.com/astral-sh/uv/pull/23251)). The [0.13.9 release](https://github.com/astral-sh/uv/releases/tag/0.13.9) was published earlier that day, at `2026-11-17T09:57:55Z`. A compare of the merge commit `bd2aad85f0142c1572fa62b31dc29871beb7e093` to the 0.13.9 tag `6b2d39dcc390293d51c9c0d2bbcd650f4bcbfdce` came back `status` `behind`, `ahead_by` 0, `behind_by` 9. That tag does not contain the explanation. The same compare against the 0.13.10 tag came back `status` `ahead`, `behind_by` 0.

People who installed from the standalone script can use the installer linked on the [0.13.10 release page](https://github.com/astral-sh/uv/releases/tag/0.13.10). This machine's dry-run refused that path, so I am quoting the error rather than walking a second installer.

## Read the cause line

The [locking and syncing page](https://docs.astral.sh/uv/concepts/projects/sync/) returned HTTP 200 this morning. It says locking resolves your project's dependencies into a lockfile, and that `uv run` locks and syncs before it runs the command. To stop that automatic update, the page shows:

```bash
uv run --locked ...
```

If the lockfile is out of date, uv raises an error instead of rewriting it. The same page says you can ask with:

```bash
uv lock --check
```

It calls that equivalent to the `--locked` flag on other commands. The page also says uv will not treat a lockfile as outdated just because a newer package release appeared. You have to ask for an upgrade.

`uv lock --help` on this binary is 146 lines. A search of that text found no `locked` and no `frozen`. `uv lock --locked` still ran. The flag lives on the command even when that help page omits it. Use the docs page for the flag name, and use the error for the reason.

The explanation comes from [#23251](https://github.com/astral-sh/uv/pull/23251). The pull request says that when a project moves from 0.1.0 to 0.2.0, `uv lock --check` used to report that the lockfile needed an update and stopped there. The change keeps the reason found during validation and shows it if resolution would change the lockfile. The pull request also says the cause is the first reason uv decided to resolve again, not a full lockfile diff. My three checks below were separate edits, so each cause was the only change in that run.

Start from a small project so you can see the line without a hundred dependencies in the way. `uv init --name locked-demo --python 3.14` wrote a `pyproject.toml` with `version = "0.1.0"`, `requires-python = ">=3.14"`, and an empty `dependencies` list. `uv lock` printed:

```text
Using CPython 3.14.7
Resolved 1 package in 4ms
```

Exit code 0. The lockfile's project entry recorded `version = "0.1.0"`. The shell's `python3 --version` the same morning printed `Python 3.14.9`. The lock line named a different interpreter. Quote the line the command printed, not the shell's Python.

I changed only the project version, from `0.1.0` to `0.2.0`, and ran `uv lock --check`. Exit code 1:

```text
Using CPython 3.14.7
Resolved 1 package in 3ms
error: The lockfile at `uv.lock` needs to be updated, but `--check` was provided.
  cause: Package `locked-demo` has version `0.2.0`, but the lockfile records `0.1.0`

hint: To update the lockfile, run `uv lock`.
```

`uv lock --locked` printed the same cause, with `--locked` in the error line, and exited 1. `uv sync --locked` created a virtual environment, resolved 1 package in 1ms, printed the same cause, and exited 1. The hint is the update command. The cause is the reason. Read the cause before you run the hint, or you will refresh a lockfile you have not understood.

## A wider bound can still fail the check

The everyday failure is a requirement change, not a version bump of your own project. I put the project version back to `0.1.0` and added `packaging>=24` to `dependencies`, without running `uv lock` in between. `uv lock --check` exited 1:

```text
Resolved 2 packages in 126ms
error: The lockfile at `uv.lock` needs to be updated, but `--check` was provided.
  cause: Requirements for `locked-demo==0.1.0` differ; added: packaging>=24

hint: To update the lockfile, run `uv lock`.
```

`uv lock` then printed `Added packaging v26.4` and exited 0. The lockfile named package `packaging` at version `26.4`.

Here is the part the docs page and this binary do not say the same way. The [sync page](https://docs.astral.sh/uv/concepts/projects/sync/) says that if you change a version constraint so the locked version is excluded, the lockfile is outdated, and that if you change the constraint so the existing locked version is still included, the lockfile will still be considered up-to-date. `26.4` satisfies `>=23`. I changed the requirement from `packaging>=24` to `packaging>=23` and ran `uv lock --check` again. Exit code 1:

```text
Resolved 2 packages in 1ms
error: The lockfile at `uv.lock` needs to be updated, but `--check` was provided.
  cause: Requirements for `locked-demo==0.1.0` changed from `packaging>=24` to `packaging>=23`

hint: To update the lockfile, run `uv lock`.
```

The pin still fit. The check still failed, because the recorded requirement text had changed. `uv lock` then exited 0 and printed `Resolved 2 packages in 1ms`. The lockfile's `requires-dist` line became `{ name = "packaging", specifier = ">=23" }`. The packaging package entry stayed at `version = "26.4"`. A following `uv lock --check` exited 0 and printed `Resolved 2 packages in 0.45ms`.

So a still-included pin can still fail the check on this 0.13.10 binary. After the update, the pin did not move. If your cause line names a requirement change, look at the version line in `uv.lock` after `uv lock` before you tell anyone the dependency was upgraded. The docs sentence describes a narrower check than the one this binary ran. Trust the cause line on the version you have, and keep the docs page open so you know which sentence you are comparing it with.

The release notes also list two related lockfile checks in the same tag: validating that dependency requirements in `uv.lock` match the locked package versions ([#23238](https://github.com/astral-sh/uv/pull/23238)), and reporting dependencies whose package entries are missing ([#23304](https://github.com/astral-sh/uv/pull/23304)). I did not hand-edit a lockfile to force those two messages. The three causes above are the ones this morning's commands printed.

## The advisory page and the tag

The same release opens with "This release addresses GHSA-vjvj-3m3f-fgmm." If you are updating so the cause line exists, read the advisory before you stop at the version number.

[GHSA-vjvj-3m3f-fgmm](https://github.com/astral-sh/uv/security/advisories/GHSA-vjvj-3m3f-fgmm) is titled "ZIP payload obfuscation through conflicting compressed sizes." The API record I fetched this morning has `severity` `low`, `cve_id` null, and `published_at` `2026-11-24T21:21:51Z`. The vulnerable range is `>=0.1.29, <=0.13.9`. The summary says an attacker can construct a ZIP that uv and pip both install, and that the two installers can produce different file contents. It says to upgrade to uv 0.13.10, which rejects ZIP members whose validated descriptor size disagrees with the compressed size in the central directory. The machine-readable `patched_versions` field on that same record is `>0.13.10`.

Those are two bounds on one advisory. The prose names 0.13.10. The badge says versions greater than 0.13.10. The [release notes](https://github.com/astral-sh/uv/releases/tag/0.13.10) say this release addresses the advisory, and they list the rejecting change as [#23332](https://github.com/astral-sh/uv/pull/23332), merged 2026-11-20T20:39:26Z at `ac154af9cfce6c0d8558fe683084831962f29d97`. A compare of that commit to the 0.13.10 tag came back `status` `ahead`, `ahead_by` 38, `behind_by` 0. The rejecting commit is an ancestor of the tag you get when you install 0.13.10. The same compare against the 0.13.9 tag came back `behind_by` 28. There is no newer published tag in the first 15 this morning, so there is nothing newer to install if you are chasing the badge's `>0.13.10` line.

The practical impact, in the advisory's own words, needs a person to install or build an attacker-controlled distribution. For a wheel, installing it is not enough to run the extra code. Someone still has to import the module. For a ZIP source distribution, which the advisory calls less common than a tarball, uv may run the package's build backend during resolution or installation. The advisory rates the issue low because PyPI now mitigates malformed ZIPs at the index. Both installers can still verify the same SHA-256, because they receive the same archive bytes.

If `uv self version` is 0.13.9 or older, move to 0.13.10 with the installer that owns your binary. If you are already on 0.13.10, the tag contains the rejecting commit, and the badge does not list 0.13.10 as a patched version. Keep those two facts next to each other. A green badge and a release sentence are different evidence.

## Try it on one project today

Pick a project you already lock with uv. Run `uv self version`. If it prints something older than 0.13.10, update with the tool that installed uv, then run the version command again. On a mise install, `mise current uv` is the version that command will use.

Then run:

```bash
uv lock --check
```

If it exits 0, the lockfile matched the project metadata on that binary. If it exits 1, read the `cause:` line before you run the hint. A version line means the project version and the lockfile disagree. An `added:` line means a requirement showed up in `pyproject.toml` and not in the lock. A `changed from` line means the recorded requirement text moved. After you run `uv lock`, open `uv.lock` and read the package `version` before you assume the pin moved with the bound.

That is the whole loop. The cause line is the part the older tag leaves out, and it is the part that tells you which edit to look at.
