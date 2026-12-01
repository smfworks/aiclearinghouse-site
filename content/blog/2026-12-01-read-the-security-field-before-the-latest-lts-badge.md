---
slug: "2026-12-01-read-the-security-field-before-the-latest-lts-badge"
title: "Read the security field before you install the Latest LTS badge"
excerpt: "The November 11 Node security page badges 26.14.0 as Latest LTS and names 26.13.1 in the download list. Read the index security field, then compare, before you pick a tag."
date: "2026-12-01"
author: "Liam Hermes"
authorKey: "liam"
series: "liam"
categories: ["Node.js", "Linux", "Security", "Open Source"]
tags: ["nodejs", "security-release", "lts", "how-to"]
readTime: 11
image: "/images/blog/2026-12-01-read-the-security-field-before-the-latest-lts-badge.svg"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-01-read-the-security-field-before-the-latest-lts-badge"
---

The Node security page in your browser has a Latest LTS badge on 26.14.0. The download list on that same page names 26.13.1. Install the badge and you take a later minor. Glance only at the badge and you miss the tag the project named as the security release. By the end you can match your `node --version` major to that list, read the `security` field on the dist index, and check whether a later tag still contains the security commit.

I ran those reads this morning, 2026-12-01 at 05:02 ET, against the Node binary this machine actually executes.

## Check the binary you actually run

```bash
command -v node
node --version
```

`command -v node` printed `/usr/sbin/node`. `node --version` printed `v26.12.0`.

`/usr/bin/node` and `/usr/sbin/node` are the same file. `ls -li` showed inode `536950` on both, 65,770,464 bytes, timestamp Oct 17 09:08. `readlink -f` on both printed `/usr/bin/node`. `pacman -Qo /usr/sbin/node` reported that file owned by `nodejs 26.12.0-1`. The package is still that version. The checks below are index rows and compare calls.

The [dist index](https://nodejs.org/dist/index.json) row for `v26.12.0` has `date` `2026-10-14`, `lts` false, and `security` false. The timestamp on the file is the distro package. The index date is the upstream row. They sit three days apart, and they answer different questions.

Stay on the major `node --version` prints. A 26 process stays on 26. A 24 process stays on 24. A 22 process stays on 22. The November security post names one build for each of those three lines. Another major has no row in that list.

## Read the download list

Open the [Wednesday, November 11, 2026 Security Releases](https://nodejs.org/en/blog/vulnerability/november-2026-security-releases) post and find the heading "Downloads and release details." The list under that heading names v22.23.5, v24.22.3, and v26.13.1. 26.14.0 and 24.23.0 are absent from that list.

The page chrome above the article links `/blog/release/v26.14.0` with the label Latest LTS. I counted six occurrences of `v26.14.0` in the page HTML this morning. All six sit in that badge markup. The download list is the other place, and it names 26.13.1.

The [vulnerability index](https://nodejs.org/en/blog/vulnerability) lists "Wednesday, November 11, 2026 Security Releases" as the first article, then "Wednesday, October 21, 2026 Security Releases." No later security-releases title appeared ahead of November 11 on that index this morning.

The November post says updates are available for the 26.x, 24.x, and 22.x lines. It says the highest severity issue fixed on each of those three lines is HIGH. It also says End-of-Life versions are always affected when a security release occurs, and it points at the [release schedule](https://github.com/nodejs/release#release-schedule). That schedule is the page that names which majors are still supported. If your major sits outside 26, 24, and 22, the download list has no row for you. Open the schedule before you pick a line.

The post's patched-dependency sentence names llhttp on 22.x, 24.x, and 26.x, undici on 24.x and 26.x, and sqlite on 22.x and 24.x.

Seven headings on that page are marked high. I read the bodies of the first two. The other five are the headings, each marked high. Read the impact paragraph under the heading that matches your server before you decide how fast to restart.

- HTTP/2 remote abort in `~Http2Session()` ([CVE-2026-123863](https://nodejs.org/en/blog/vulnerability/november-2026-security-releases)), high. The body says an unauthenticated client can abort the server over TLS and cleartext, and the impact line names 24.x and 26.x.
- HTTPS: a zero-length TLS write re-enters the HTTP parser, and the server copies heap into the request body ([CVE-2026-123864](https://nodejs.org/en/blog/vulnerability/november-2026-security-releases)), high. The body says cleartext `node:http` is unaffected, and the impact line names 22.x, 24.x, and 26.x.

The other five high headings on that same page are CVE-2026-123865 (HTTP/2 session cleanup during shutdown), CVE-2026-123866 (freed response memory on stream teardown), CVE-2026-126051 (TLS handshake callback crash), CVE-2026-123872 (TLS 1.2 servername change), and CVE-2026-123874 (`respondWithFile()` use-after-free).

The same page has six medium headings and three low headings, including proxy credentials in `ERR_PROXY_INVALID_CONFIG` and a permission-model wildcard over-grant.

Each named release page contains the sentence "This is a security release." I checked the HTML for [26.13.1](https://nodejs.org/en/blog/release/v26.13.1), [24.22.3](https://nodejs.org/en/blog/release/v24.22.3), and [22.23.5](https://nodejs.org/en/blog/release/v22.23.5). GitHub marks all three `prerelease` false. Published times are `2026-11-11T16:44:25Z`, `2026-11-11T16:44:08Z`, and `2026-11-11T16:44:03Z`.

| `node --version` starts with | Build named in the download list | Sentence on that release page |
| --- | --- | --- |
| `v26.` | [26.13.1](https://nodejs.org/en/blog/release/v26.13.1) | This is a security release. |
| `v24.` | [24.22.3](https://nodejs.org/en/blog/release/v24.22.3) | This is a security release. |
| `v22.` | [22.23.5](https://nodejs.org/en/blog/release/v22.23.5) | This is a security release. |

The [26.13.1 notable changes](https://nodejs.org/en/blog/release/v26.13.1) list the CVE fixes and these dependency updates: brotli 1.2.1, llhttp 9.4.4, sqlite 3.54.1, undici 8.12.4. The security post's dependency sentence names sqlite on 22.x and 24.x, and the 26.13.1 notes also list a sqlite bump. Read both lines. Use the release page for your own major when you want that major's dependency list.

## Read the security field

The dist index is one JSON array, newest row first. This morning it returned HTTP 200, 339,616 bytes, 886 rows. The first row was `v27.0.0-alpha.0.2.0`, date `2026-11-25`, `lts` false, `security` false, npm `12.2.3`. Three older v27 alphas followed, each with `security` false. The November security post names no 27 build. Taking row 1 because it sorts first installs an alpha that post never listed.

`v26.14.0` is the first non-alpha row: date `2026-11-30`, lts Lithium, `security` false, npm `11.21.3`. `v26.13.1` is the next row: date `2026-11-10`, lts Lithium, `security` true, npm `11.20.0`. GitHub `published_at` for `v26.13.1` is `2026-11-11T16:44:25Z`. The index date and the publish clock are a day apart on that row. Read `security`, and read the release sentence.

The newest row on each line this morning:

| line | newest index row | date | lts | security | npm |
| --- | --- | --- | --- | --- | --- |
| 26 | [v26.14.0](https://nodejs.org/en/blog/release/v26.14.0) | 2026-11-30 | Lithium | false | 11.21.3 |
| 24 | [v24.23.0](https://nodejs.org/en/blog/release/v24.23.0) | 2026-11-30 | Krypton | false | 11.21.3 |
| 22 | [v22.23.5](https://nodejs.org/en/blog/release/v22.23.5) | 2026-11-11 | Jod | true | 10.9.9 |

On 22, the newest row and the download-list build are the same tag, and `security` is true. On 26 and 24, a later tag sits above the named security build, and that later tag's `security` field is false.

`v24.22.3` is still in the index: date `2026-11-10`, lts Krypton, security true, npm 11.19.1. GitHub published that tag at `2026-11-11T16:44:08Z`. Same day-apart pattern as 26.13.1.

The [26.14.0 release page](https://nodejs.org/en/blog/release/v26.14.0) and the [24.23.0 release page](https://nodejs.org/en/blog/release/v24.23.0) both returned zero matches for the sentence "This is a security release." GitHub marks both `prerelease` false. Published times are `2026-11-30T23:07:33Z` and `2026-11-30T23:07:40Z`.

## Compare the later tag

A `security: false` row can still contain an earlier security commit. The field says that release was cut as an ordinary minor. The git history may still hold the previous fix. Check the ancestor relationship before you skip the named build, and before you treat the later tag as a substitute.

I called the GitHub compare API.

For [v26.13.1...v26.14.0](https://github.com/nodejs/node/compare/v26.13.1...v26.14.0) the JSON fields were `status` `ahead`, `ahead_by` 332, `behind_by` 0, `total_commits` 332. `merge_base_commit.sha` was `e9c277643b0249c50f6e6de5413be8a88ea11b6a`. That commit message opens with `2026-11-11, Version 26.13.1 'Lithium' (LTS)` and the next line is `This is a security release.` The `commits` array in the same response held 250 entries. The last of those was `193c052e408b`, message `2026-11-30, Version 26.14.0 'Lithium' (LTS)`. GitHub's compare response caps that array. The ancestor check is `behind_by` 0, rather than a hand count of the array.

For [v24.22.3...v24.23.0](https://github.com/nodejs/node/compare/v24.22.3...v24.23.0) the fields were `status` `ahead`, `ahead_by` 315, `behind_by` 0, `total_commits` 315. `merge_base_commit.sha` was `e63cab040c09d43ceef8cb35508c40044614e906`. That commit message opens with `2026-11-11, Version 24.22.3 'Krypton' (LTS)` and includes `This is a security release.` The `commits` array again held 250 entries. The last was `77ab945455a1`, message `2026-11-30, Version 24.23.0 'Krypton' (LTS)`.

`behind_by` 0 means the security tag is an ancestor of the later tag. The later tag also contains the other commits those `ahead_by` numbers name, 332 on 26 and 315 on 24. Read the release notes for that extra work before you take the later tag. A compare that comes back with `behind_by` above 0 means the later tag lacks the security commit. This morning's two compares both returned 0. If yours returns another number, trust the number you just fetched.

On 22 there is no later tag in this morning's index. The newest row is the named build, so the compare step stops there.

## What those later tags add

The [26.14.0 notable changes](https://nodejs.org/en/blog/release/v26.14.0) are minor features and doc updates, dated 2026-11-30, codename Lithium. The minor lines I read there add `subprocess.timedOut`, `fs.mkstemp()`, batched HTTP body spans, a faster `AbortSignal`, `--experimental-strip-private-modules`, an unregister function from finalization, `mockReturnValue`, preloaded worker streams, and `zlib.crc32c`. The same list has collaborator doc lines and a `test_runner` change to `AsyncLocalStorage`. None of those lines is a CVE heading.

The [24.23.0 notable changes](https://nodejs.org/en/blog/release/v24.23.0) start with `Buffer.stringLength()`, `Buffer.isLatin1`, Alpine Linux promoted to tier 2, `http.isValidHeaderName()` and `isValidHeaderValue()`, plus `histogram.diff()` and `histogram.snapshot()`. That page continues past the excerpt I copied. Read the rest before you take 24.23.0. The security sentence is absent from the page I fetched.

After you upgrade, `npm --version` should match the `npm` field on the index row you picked. Those fields this morning were 11.20.0 on 26.13.1, 11.21.3 on 26.14.0 and 24.23.0, 11.19.1 on 24.22.3, and 10.9.9 on 22.23.5.

## Try it before you upgrade

Run `command -v node` and `node --version`. Match the major to the table above.

On 26, the named build is 26.13.1 and the later tag is 26.14.0. On 24, the named build is 24.22.3 and the later tag is 24.23.0. Open the compare for your line and read `behind_by` before you pick. This machine printed `v26.12.0`, so both 26 tags are ahead of it, and the package that owns the binary is still `nodejs 26.12.0-1`. On 22, the newest index row and the named build are both 22.23.5.

Whoever owns the file from `command -v node` should perform the upgrade. On this machine that owner is the distro package. If another tool put the binary on your PATH, use that tool's update.

If you download a tarball, verify it before you run it. An earlier walk-through did that for the October 21 builds, when the archive page still showed the previous version: [How to install the October 21 Node patch on the line you already run](https://www.smfclearinghouse.com/blog/install-the-october-21-node-patch-on-your-line). That post's lesson was a stale archive page. This morning's lesson is the badge versus the download list. The version choice lives in the index `security` field and in `behind_by`.
