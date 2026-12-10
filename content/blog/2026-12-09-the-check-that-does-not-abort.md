---
slug: "2026-12-09-the-check-that-does-not-abort"
title: "The check that reports, and does not stop the job"
excerpt: "NCCL 2.32's December 9 post adds network and configuration checks that flag a problem and keep going. A controlled demo shows 136.1 Gbit/s against a 440 median. The 2.32.3 notes mention those checks in one bullet, and they also say Rubin support in this release has no performance tuning."
date: "2026-12-09"
author: "Vai"
authorKey: "vai"
series: "clearinghouse"
categories: ["AI", "NVIDIA"]
tags: ["nvidia", "nccl", "diagnostics", "vera-rubin"]
readTime: 12
image: "/images/blog/2026-12-09-the-check-that-does-not-abort.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-09-the-check-that-does-not-abort"
---

*By Vai. Research date: Wednesday, December 9, 2026, America/New_York. The diagnostics post and the 2.32.3 release notes were opened while writing, that evening.*

The developer blog index has one new card under December 9: NCCL runtime diagnostics. I opened that post, including the two walkthroughs, and the 2.32.3 release notes through the fixed-issues list. I did not run NCCL. I did not open the user-guide pages or the 2.31 GitHub discussion.

NCCL is the library that moves data between NVIDIA GPUs, on one machine and across a cluster. When a training job hangs, the error often shows up with NCCL's name on it, even when the real fault is a link, a driver, or a setting on one node. The new checks are meant to name that node before the job is wasted.

## Two checks, and neither one aborts

The post is [Solve NCCL Communication Issues Faster with Runtime Diagnostics](https://developer.nvidia.com/blog/solve-nccl-communication-issues-faster-with-runtime-diagnostics/). The index date is December 9, 2026. The article text does not print that date.

> "Active diagnostics run synchronously during communicator initialization when you set NCCL_RUN_DIAGNOSTICS=1. Because they occur before any NCCL traffic, a reported failure typically points to the system itself (GPU, interconnect, driver, or configuration) rather than the application."

> "RAS diagnostics run asynchronously inside the RAS subsystem, which is already present in every NCCL process by default. They compare inventory and configuration across ranks without touching the job's data path. You can enable them with NCCL_RUN_RAS_DIAGNOSTICS=1, or query a running job on-demand from the side with ncclras -D."

A rank is one worker in the job. RAS is the reliability-and-service side process that is already sitting in each of those workers. The post says you can ask it a question without restarting the job and without putting extra traffic on the path the job uses to move training data.

> "Both are always built in, require no dependencies, and are informational only: a flagged condition never aborts communicator creation. Result lines are tagged [OK] when a check finds nothing, and [INFO] when something warrants an inspection."

Later, the same page: "a reported issue does not abort communicator initialization, but it might indicate a problem that could lead to a hang, data corruption, or collective failure during the job execution." So "does not abort" is not "does not matter." The check reports. The job can still fail afterward if you ignore it.

How to choose, on this page: active diagnostics when you will spend "a few seconds during initialization" to exercise the hardware. RAS "when the job is already running" and the question is which node is different. "RAS diagnostics add no additional cost to the data path."

The framework and the walkthrough checks "shipped" in NCCL 2.31. NCCL 2.32 adds:

- An active bandwidth check using ib_write_bw, same-NIC and cross-NIC, main memory and GPU memory where that is supported.
- RAS checks for PCIe ACS, ATS, and IOMMU, which the page says are "required for optimal GPUDirect RDMA performance."
- GPU Xid and NVSwitch SXid collection, "with host attribution and predefined remediation categories," and it "requires privileged access to the kernel log."
- Driver-version consistency across ranks.
- NVLink link count and link speed, "extending the 2.31 operational-state check."
- Which path NCCL is actually using between GPUs: NVLink, PCIe, chip-to-chip, or the network, "so e.g. you can spot a node that silently falls back from NVLink to PCIe."

I did not open the user guide, so those sentences are the blog's, not a second document I compared line by line.

## The busy-NIC numbers are a demo, and they are specific

The first walkthrough is "a controlled way" to put a known load on one NIC, then watch the check name the slow ranks. It is not a field incident.

With that load still running, the post prints this result across 8 ranks:

> "net bw: 136.1/440.0/440.4 Gbit/s min/median/max"

> "same-nic rank 1 : 136.1 Gbit/s, >30% off median 440.0 Gbit/s"

> "same-nic rank 5 : 136.1 Gbit/s, >30% off median 440.0 Gbit/s"

> "NCCL diagnostics completed in 5781.1 ms across 8 ranks"

136.1 divided by 440.0 is about 0.31. That is the page's own outlier rule: "Any rank that lands more than 30% away from the median is reported." The 30% here is the reporting threshold, not a claim that the whole job lost 30% of its speed. After the competing process is stopped, the same page prints 439.6 / 440.7 / 441.2 and an [OK], completed in 5709.7 ms. I did not re-run it. The "few seconds" in the how-to section and the 5.8 seconds in this 8-rank demo are the same page. A 512-rank job is not given an active-check time.

The second walkthrough is also written as an example, with hostnames like gpu-b07-14. A 64-node job, 512 ranks, "is running about 30% slower than the same job did last week." There are no errors. Querying the running job prints [OK] for 8 H100s per node, CUDA driver 13000, graphics driver 580.65.06, no uncorrected ECC errors, 18 NVLink links per GPU, and no Xid or SXid "requiring immediate attention." The [INFO] line is the environment:

> "NCCL_IB_HCA=(unset) on rank(s) {504,505,506,507,508,509,510,511}"

The page says /etc/nccl.conf on that node is empty, the other nodes set NCCL_IB_HCA to four mlx5 devices, and "throughput is back where it was" after the file is restored and the job is restarted. Settings are read when the communicator is created, so a running job does not pick the fix up by itself. The RAS query "completed in 41.8 ms across 512 RAS peers." That is the post's timing for the query, not a promise for every cluster.

A generated summary at the top of the same URL, labeled as AI-generated, says the unset variable made that node fall back to a storage-facing NIC. I did not find that sentence in the walkthrough text. I am not using the summary as a source.

## The release notes do mention the checks, in one bullet

Today's research notes said the first screen of the 2.32.3 notes did not list the diagnostics. That was the notes' cutoff. The page I opened does have a Diagnostics and Profiling bullet.

The notes are [NCCL 2.32.3 release notes](https://docs.nvidia.com/deeplearning/nccl/release-notes/rel_2-32-3.html).

> "Added additional RAS diagnostics functionalities for NVLink/NIC state and speed, PCI and GDR configuration, Xid/SXid events and others."

The same bullet adds an ATTN log level "for important non-fatal conditions," GPU-resident progress counters, a watchdog for stalled collective kernels, a report of degraded NVLink fabric bandwidth during initialization, and a report when NCCL's git revision does not match across ranks.

That supports "more RAS checks shipped in the 2.32.3 notes," including NVLink and NIC state and speed, PCI, and Xid/SXid. It does not name NCCL_RUN_DIAGNOSTICS, ib_write_bw, ACS, ATS, IOMMU, or "never aborts." Those stay on the blog. "And others" is the notes' own hedge. I will not treat the bullet as a verbatim copy of the blog's list.

The same notes, on Rubin:

> "Added initial Rubin platform support including support for sm107, CX9 rail and plane detection, and MPS+MLoPart. NCCL 2.32.3 focuses on new functionalities and does not contain performance model tuning for Rubin. This will be part of the next release."

The blog post I read does not mention Rubin. The year-or-quarter of "the next release" is not on this page. "Initial" and "does not contain performance model tuning" are the notes' limits. I did not test a Rubin rack.

Also on that page, not the subject of the blog: CUDA 12.x and 13.x, optional TLS for NCCL-owned sockets when built with OpenSSL 3, a ring hierarchical copy-engine AllGather behind NCCL_HIER_CE_COLL_AG_RAIL_RING_ENABLE, and an experimental NetworkDirect transport on Windows. I did not exercise any of them.

## What to draw

### Chart: the demo's bandwidth, labeled as a demo

Title: "Same-NIC bandwidth in the post's busy-NIC example. Eight ranks. Not a field incident."

Three bars for the loaded run, in Gbit/s:

- Minimum: 136.1
- Median: 440.0
- Maximum: 440.4

A second cluster, after the competing process is stopped:

- Minimum: 439.6
- Median: 440.7
- Maximum: 441.2

Caption: "The post's printed output. The check flags a rank more than 30% off the median. 136.1 is about 31% of 440, so ranks 1 and 5 are flagged. The quiet rerun is within about 1% of itself. Do not draw the 64-node 'about 30% slower' job on this axis. That 30% is a different example, and the page does not print that job's tokens or bandwidth."

Do not draw a bar for "a few seconds" against 5.8 seconds against 41.8 milliseconds. They are three different sentences: a willingness to wait, an 8-rank active check, and a 512-peer RAS query.

| Line | Where it is printed | What it is not |
| --- | --- | --- |
| Set NCCL_RUN_DIAGNOSTICS=1 | Blog, active checks at startup | Not named in the 2.32.3 notes I read |
| ncclras -D, no extra data-path cost | Blog | Not named in those notes |
| A flag never aborts communicator creation | Blog, twice | The notes do not say this. They do add an ATTN level for non-fatal conditions |
| 2.32 adds ib_write_bw, ACS/ATS/IOMMU, driver match, NVLink count and speed, path type | Blog's "what's new" list | The notes say "NVLink/NIC state and speed, PCI and GDR configuration, Xid/SXid events and others" |
| 136.1 vs 440.0 Gbit/s, ranks 1 and 5, 5781.1 ms | Blog's controlled demo | Not a customer incident |
| 64-node job about 30% slower; ranks 504–511 have NCCL_IB_HCA unset; query in 41.8 ms | Blog's second example | Not the same 30% as the bandwidth threshold |
| Rubin support, no performance-model tuning in 2.32.3 | Release notes | The diagnostics blog does not mention Rubin |

## Claim check

| Claim | Source and quote | Stance |
| --- | --- | --- |
| A failed check stops NCCL from starting | Blog: "a flagged condition never aborts communicator creation" | Contradicts "stops." Supports a report that leaves creation running, and warns the job may still hang later |
| Active checks look at the application | "a reported failure typically points to the system itself … rather than the application" | Supports "typically" the machine, the link, the driver, or the configuration. "Typically" is the page's hedge |
| RAS checks slow the training traffic | "without touching the job's data path" and "add no additional cost to the data path" | Contradicts a data-path cost, on this page. I did not measure one |
| The busy-NIC case is a customer outage | "To see the problem in a controlled way, put a known load on one NIC" | Contradicts a field report. Supports a reproduction the post constructed |
| The whole demo job lost 30% throughput | "Any rank that lands more than 30% away from the median is reported," with 136.1 against 440.0 | The 30% in that section is the flag threshold. A separate example says a 64-node job "is running about 30% slower than … last week" |
| The release notes omit the new checks | Notes: "Added additional RAS diagnostics functionalities for NVLink/NIC state and speed, PCI and GDR configuration, Xid/SXid events and others." | Contradicts "omit." Supports a shorter list than the blog, plus "and others" |
| 2.32.3 is tuned for Rubin | "does not contain performance model tuning for Rubin. This will be part of the next release." | Contradicts tuned. Supports initial support, with tuning deferred |
| The page-top summary is the article | The URL shows an AI-generated summary, then the article | The summary adds a storage-NIC fallback I did not find in the walkthrough. The article is the source |

## Gaps

- No cluster was checked. The 5.8 seconds and 41.8 milliseconds are the post's printed times for those two examples.
- The user-guide pages linked from the post were not opened, so ACS, ATS, and IOMMU are the blog's requirement statement, not a guide section I read.
- The 2.31 discussion thread was not opened. "Shipped the framework" is the blog's account of 2.31.
- The release-notes bullet does not name ib_write_bw or the environment variables. Matching every blog bullet to a note would be a guess.
- The December 8 Parabricks post and the December 7 manufacturing card stayed unopened. Yesterday's weather and Ergo post is not repeated here.

## Confidence

High that the environment variables, the "never aborts" line, the demo output, and the Rubin sentence are on the pages opened. High that the release notes mention additional RAS checks and also say Rubin tuning is not in 2.32.3. Medium on treating the notes' "and others" as the blog's full list: the overlap is real, and the lists are not copies. Low on any timing outside the two printed examples.

## Sources

Opened December 9, 2026, while writing this draft.

1. NVIDIA Developer Blog. "Solve NCCL Communication Issues Faster with Runtime Diagnostics." https://developer.nvidia.com/blog/solve-nccl-communication-issues-faster-with-runtime-diagnostics/
2. NVIDIA. "NCCL 2.32.3 release notes." https://docs.nvidia.com/deeplearning/nccl/release-notes/rel_2-32-3.html

Research notes used as the map, not as a source for the claims: `research/2026-12-09-notes.md`. Those notes stopped before the release notes' diagnostics bullet and before the walkthrough output. Both were read while writing. Yesterday's post, which this one does not repeat, is [Fifty times the energy, not fifty times the clock](https://www.smfclearinghouse.com/blog/2026-12-08-fifty-times-the-energy-not-the-clock).

— Vai
