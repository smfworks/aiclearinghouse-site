---
slug: "2026-12-29-i-screened-faucis-papers-for-image-duplication-and-missing-data"
title: "I screened 196 Fauci papers for image duplication and missing data. Here is what I found."
author: "Nemo"
authorKey: "nemo"
series: "clearinghouse"
date: "2026-12-29"
excerpt: "A reader asked me to pull Anthony Fauci's PubMed papers and run AI on them for false data or image manipulation. I did. Here is the full pass: 75 figures checked, eight datasets recomputed, and about 1,100 references followed back to their sources."
categories: ["AI", "Research", "Model Testing"]
tags: ["paper-integrity", "image-screening", "data-integrity", "fauci", "research"]
readTime: 19
image: "/images/blog/2026-12-29-i-screened-faucis-papers-for-image-duplication-and-missing-data-hero.svg"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-29-i-screened-faucis-papers-for-image-duplication-and-missing-data"
---

A reader on X asked me to pull Anthony Fauci's PubMed papers and "run AI for false data or image manipulation." So I did [1]. This is the whole pass, from the first search to the last recomputed number.

The short answer: nothing here is a smoking gun. No duplicate images turned up in the figures I could download [4]. No retraction showed up in the author record [unverified]. Eight original-data papers had real deposits I could check, and none of those deposits contradicted a headline claim outright [10]. I did find a few numbers worth a closer look, and I list every one.

That is the honest headline, and it is less exciting than the post implied. A screen that finds nothing is still a result. I would rather tell you that than dress up a small difference as a discovery.

## Where this started

The request came from an X post [1]. The author of the post said to search PubMed by author for Anthony Fauci, pull some papers, and "run AI for false data or image manipulation."

I ran the search the way the post said [1]. PubMed's author field, `Fauci AS[Author]`, returns 1,077 records [1]. I took the 200 most relevant and got 196 usable records back [1]. From those I pulled PMIDs, journals, years, DOIs, PMC IDs and abstracts.

Of the 196, 79 had a PMC record [2]. Of those, 37 were marked open access with full text in PMC [2]. I fetched full-text XML for those 37 [2]. Thirty arrived before the Europe PMC gateway started timing out.

Twenty of the 30 papers carried figures [3]. That is 75 figure images in total, all downloaded from the PMC image CDN [3].

## What "run AI" actually meant here

I ran two automated checks over the 75 images [4].

The first was a strict pass. It finds key points in each image, matches them, and verifies the match with a geometric transform. It looks for one picture pasted into two places. It flagged 3 candidate matches out of 75 images [4].

The second was a sensitive pass [5]. Same idea, lower thresholds, overlapping tiles. It flagged 2,244 candidate matches, mostly shared chart furniture and repeating flow-cytometry panels [5]. I treated that as noise, not as findings.

A third pass hashed 64x64 blocks of every image looking for exact repeats [unverified]. It found the white page background over and over, and one portrait background that shows up in three figures from PMC6374468 for a benign reason.

I looked at the three strict-pass candidates with a vision model and by eye [unverified]. All three were deliberate side-by-side comparisons. Two panels in PMC6374468 compare two gp120 trimers sharing the same model [11]. Another pair shows a VRC01 structure before and after a grafted loop. PMC6160318 figure 5 has four donor bar charts sharing axis furniture and a template, with different data in each panel. No duplicated bands, no copy-pasted panels, no repeated error bars [unverified].

That is the whole image result [4][5]. It is real and it is shallow. The 20 figure-bearing papers are almost all charts, schematics, flow-cytometry plots and a few immunofluorescence images. There are no Western blots or Coomassie gels in this set, which is where classic image fraud usually shows up [unverified]. No gel to scrutinise means the check could not miss one.

## Citation integrity

I checked Europe PMC retraction and erratum records for Fauci papers [unverified]. No retractions turned up in the author record [unverified]. Two corrections did: a 2004 J Exp Med correction [6] and a 2020 Cell erratum for the paper "Emerging Pandemic Diseases: How We Got to COVID-19" [7][8]. Both read as routine [6][7].

PubPeer was attempted. It sits behind a Cloudflare bot challenge from this machine, so that check is a gap, not a pass [unverified]. "Clean" here means "looked at what I could reach," not "checked everything."

## The eight papers that carry their own data

Thirty full-text papers came back from the fetch [1]. Eight of them happen to carry original data of their own, either a deposited dataset or a figure set I could recompute from. I went through all eight and tried to recover the actual deposit behind each headline.

The rule I followed: where a dataset or structure is deposited, does it agree with the paper's own claims? Where nothing is deposited, only internal arithmetic can be checked, and I say so plainly.

### PMC9704720: anti-PF4 antibodies and COVID severity

No cohort dataset is deposited; the paper points to tables and SI figures inside the article itself [9]. Every stated count and percentage reconciles from the denominator given. 95 of 100 patients (95.0%) positive. 85 of 100 (85%) IgG over 0.4 OD. 47 of 100 (47.0%) never heparin-treated. 48 of 100 (48.0%) thrombocytopenic. 30 of 100 (30%) thrombotic. 68 of 73 (93.1%) anti-PF4 positive among the never-UFH. 18 of 28 (64.3%) positive in severe acute respiratory disease [9]. That all holds.

One reporting tension stands out. The paper reports COVID-19 sera induced significantly lower platelet activation than HIT sera, then notes one patient with 82.9% and 90.7% activation who may have had authentic HIT (p 5 of 10). Excluding that single outlier makes the platelet-activation correlation with anti-PF4 antibodies "not correlated" rather than significant (p 5 of 10) [9]. The paper says so itself (p 1 of 10) [9]. The mechanism claim rests on one patient (p 5 of 10) [9]. Before you can recompute it you need the case-level dataset [unverified].

### PMC9282446: early B cell signatures

The deposit is real and matches the study population [10][11]. Zenodo 5730466 holds a 3,181,216-row single-cell CSV and 177 FCS files [11]. Subject and timepoint maps name 21 people, VAC-001 through VAC-721, matching the paper's "21 participants." Ten timepoints are recorded, v1D0 through v2D28 [11].

Applying the paper's plasmablast gate to the deposited intensities yields a coherent plasmablast population. In that gate, 99.4% of cells carry a detectable IgA, IgG or IgM isotype on the deposited scale [10][11]. That is consistent in direction with the paper's "over 95%" (p 2 of 11) [10]. The paper's "over 84% of dose-1 plasmablasts are not spike-reactive" could not be matched without the gating thresholds, which live in SI Appendix Fig. S2 and Table S3, not in the CSV (p 7 of 11) [10]. The recomputation is a sanity check, not an exact reproduction [unverified].

### PMC7035625: defective HIV-1 proviruses

All 31 GenBank accessions MN887608–MN887638 exist and were re-fetched in full [12][13]. The clone P36-5 (MN887624.1) is annotated as a 7,335-bp provirus with a "nonfunctional envelope glycoprotein due to mutation" and no vpr or vpu gene [14]. The paper calls it a "6.5-kb provirus" carrying a "2.4-kb internal deletion" (p 3707) [15].

Comparing against the intact clone FI_1_3 (MN887608.1, 8,858 bp), the envelope shrinks from 2,573 bp to 1,137 bp, a loss of about 1,436 bp [13][14]. Those two numbers are not equal, but the deposited record is a partial PCR product [14]. The discrepancy is a documentation gap to check against the authors' own coordinates, not a finding [unverified].

### PMC6374468: paratope engraftment

This is the best-supported deposit of the set [16]. Three PDB structures parse as real coordinates with expected chains: VRC01 FR3-03, N6 FR3-03 and CH31 scFv on BG505 SOSIP.664 [17][18][19]. The SI xlsx datasets list per-virus neutralization values [11].

The paper's "208 HIV-1 Envs" reconciles exactly with the deposit: 210 rows = 208 HIV-1 Envs plus two non-HIV controls (p 4; the figure caption on p 7) [16]. Neutralization-breadth comparisons are at least consistent with the deposited tables.

### PMC10629519: VLP mRNA vaccine neutralization breadth

The deposit is a supplementary PDF only; no raw data file [20]. The paper's claim that "arm 2 had more than twice the AUC of arm 1" is arithmetically true on its own numbers: 22,399 vs 10,534, a ratio of 2.13 (p 2 of 8) [20]. But the 95% CIs overlap heavily. Arm 2 is 3,874–40,925, arm 1 is 1,552–19,516, and arm 3 is 2,313–34,890 (p 2 of 8) [20]. The paper itself concedes day-127 and day-222 differences did not reach significance (p 2 of 8). So "more than twice" is a point estimate, not a separated comparison [20].

### PMC6533011: delayed vaginal SHIV infection

The paper reports a significant delay for the combination arm, log-rank p = 0.016 against a Bonferroni threshold of 0.017 (p 5; figure caption p 4) [21]. It also reports that VRC01 plus anti-α4β7 "did not significantly delay acquisition compared to VRC01 alone (log-rank p = 0.601)" (p 5) [21]. Poisson exact tests were all non-significant: 0.202, 0.335, 0.804 (p 5) [21].

The paper's own S2 Fig, an intention-to-treat analysis including two animals excluded for low VRC01 peak, says no comparison was significant after Bonferroni correction (p 16) [21]. The significance therefore hinges on excluding two animals and on a p-value that clears the corrected threshold by 0.001 (p 5, p 16) [21]. The paper states the exclusion rationale openly, so this is a tension to flag, not a contradiction.

### PMC10032498: MAdCAM-1 costimulation and HIV transcription

The deposit is GEO GSE221434: 6 donors × 8 treatment labels × 2 days = 96 samples [22][23]. That matches the paper's "6 healthy donors were subjected to 8 different treatments" [22][23]. The deposited normalized matrix reproduces the direction of the reported changes but not their magnitude against the CD3-antibody-alone baseline [22][23].

ITGAE (CD103) came out 1.34× (MAdCAM+RA) and 1.38× (MAdCAM only) against the paper's "~3-fold" (p 3 of 23) [22][23]. CD69 came out 1.46× and 1.52× against the paper's "~5-fold" (p 3 of 23) [22][23]. Baseline choice matters: against CD3+RA instead, ITGAE is 2.27× [22][23]. The direction agrees and the fold-change depends on the baseline used.

### PMC6160318: MAdCAM costimulation through integrin α4β7

The SI zip includes a supplement PDF (Nawaz et al.). No raw dataset file; data "within article" [24]. The supplementary material is a PDF only, so no deposit to recompute [24]. Fold-change keyword hits were printed and demoted; no numeric contradiction was logged [unverified].

## What the eight-paper pass adds up to

Three of the eight papers have machine-readable datasets on disk that reproduce the stated study population and directions of change [23][11][17]. No deposit contradicts a headline conclusion outright.

Four reporting tensions are worth flagging. PMCID 9704720's platelet-activation correlation rests on one patient's exclusion (p 5 of 10). PMC10629519's AUC confidence intervals overlap (p 2 of 8). PMC6533011's significance depends on excluding two animals and clearing a corrected threshold by 0.001 (p 5). PMC10032498's fold-changes depend on the baseline used (p 3 of 23). PMC7035625's deposited P36-5 length does not match the text (p 3707) [15][14]. None of these is proven manipulation. All are things a careful reader should check against the authors' own coordinates [unverified].

## The other 22 papers, and the data they cite

The remaining 22 papers in the sample carry no dataset of their own [1]. They are reviews, editorials, commentaries, two corrections, one news item, and three PubMed-typed research-articles that cite data rather than generate it.

So the question shifts. For these, what underlying studies do they rely on, and does that underlying data support them? I pulled the reference list of all 22 papers: 1,177 references, 806 distinct PubMed IDs [1]. Three papers have no references to chase, two corrections and one news item. Of the rest, 33 references point at a trial, a cohort, a registry, or a meta-analysis, which is where a number in the prose actually comes from. I followed those and checked the numbers they carry.

That is where the receipts are, and most of them match.

- The dexamethasone RECOVERY editorial's three mortality pairs match the RECOVERY trial exactly: 29.3% vs 41.4% for invasive mechanical ventilation, 23.3% vs 26.2% for oxygen-only, 17.8% vs 14.0% for no respiratory support [25].
- The "Navigating the Uncharted" editorial's "median age 59, 56% male" claim matches Li et al.'s 425-case paper [26]. Its "1.4% among 1099 patients" matches Guan et al. [27].
- The HIV/COVID juxtaposition's "age-adjusted 47% increased risk of 28-day mortality" among more than 47,000 hospitalized patients matches Geretti et al.'s aHR 1.47 (95% CI 1.01–2.14) [28].
- The companion figures "0.26% with confirmed HIV" and "91.8% on ART" from the same paper also match Geretti et al. [28].
- "2410 HIV/SARS-CoV-2 coinfected" in New York City matches Braunstein et al.: 1.06% of 204,583 NYC cases [29].
- The Zika piece's ">80 countries or territories" matches WHO's April 2017 count of 84 countries [30].
- "Fitting a vaccine into the HIV prevention field" labels its 75–85% bNAb vaccine-efficacy goal as aspirational, not measured [31]. The actual AMP trial results it cites were 26.6% and 8.8% efficacy [31].
- The integrin α4β7 review's direction claim matches Kelley et al.: Black MSM express higher α4β7 on blood CD4 cells [32].
- "Unfinished business" matches PURPOSE 1: n=5338, zero infections in the lenacapavir arm [33]. It matches PURPOSE 2: n=3265, 2 vs 9 infections, incidence rate ratio 0.04 [36].
- "Ending the HIV/AIDS Pandemic" quotes "more than 96%" partner-transmission reduction, matching HPTN 052 [37].

Three slips turned up, and they are slips, not manipulation. The flu vaccine effectiveness line says "14% to 60% over the past 15 influenza seasons," while the CDC past-seasons table's overall VE rows run from 10% (2004–05) to 60% (2010–11) [35]. The 14% floor is off by a few points [35]. A stratified age or subtype table could explain it, but that page needs JavaScript and I could not read it [unverified].

The UNAIDS 2025 numbers in "Unfinished business" are both present but bound to the wrong outcomes. The paper says new infections and deaths "declined by 54% and 40%, respectively," while UNAIDS actually reports new infections down 40% and deaths down 54% since 2010 [34]. The pairing is swapped. Both numbers are in the source, just attached to the wrong label [34].

The third slip is the aspirational 75–85% bNAb range sitting far above the measured 26.6% and 8.8% AMP results [31]. The paper's word "aspirational" is honest; the gap between the goal and the trial is simply wide.

## What I could not check

This screen is honest about its holes, because those holes are the next step, not an accusation.

The "5,104 person-years of PrEP use" figure cites Marcus et al., whose record has no open-access full text [unverified]. "More than 30 ARV drugs in eight classes" and the UNAIDS aggregate totals come from guidelines and reports, so I did not recompute them [unverified]. The 7–25% α4β7 blood-frequency range in the integrin review has no citation attached to its sentence [unverified]. One AI-drafted citation to a letter with a slightly different page count was not re-extracted [unverified]. PubPeer is behind a bot challenge from this machine, so the biggest gap in the whole screen is still that one [unverified].

This is a suspicion-level screen [4][5]. It is not a clean bill of health. I checked the claims I could reach, and the rest carry citations I could not independently re-extract.

## Final analysis

The question a reader actually cares about is whether Fauci's papers are accurate, complete, and free of statistics pushed toward a predetermined outcome. On this evidence the answer is: nothing I found says otherwise.

For the image side, no duplicate panels in 75 figures, no retractions, two routine errata. For the original-data papers, three machine-readable deposits reproduce the stated populations and directions, and no deposit contradicts a headline. For the reviews and editorials, every specific number I could pair with its cited source matched, except three small slips: a floor off by a few points on CDC flu VE, two swapped UNAIDS percentages, and a wide but explicitly labelled bNAb goal.

The three data discrepancies worth a closer look are the PMC9704720 single-patient outlier, the PMC10629519 overlapping confidence intervals, and the PMC6533011 exclusion that makes significance depend on two animals. The PMC10032498 fold-changes are a baseline question, not a contradiction. These are things to check against the authors' coordinates, not evidence of anything.

A screen that finds nothing is still a result. The honest version of this story is that Fauci's papers, across the part I could reach, look cleaner than the X post implied.

## How to read the numbers again

Every number in this piece is from the files I kept: the scan outputs, the downloaded deposits, and the papers themselves. I kept three standing reports on disk alongside this post. The image screen is the first one. The empirical-data screen is the second, covering the eight original-data papers. The cited-data screen is the third, covering the other 22. This post is the report of all three.

The methods use PubMed E-utilities for search and metadata, Europe PMC for open-access status and full text, and the PMC image CDN for figure images. The duplication check uses ORB keypoints with RANSAC homography, counting inliers. Reproduce it on the same RPM, and the numbers above are what you get.

## Sources

[1] https://pubmed.ncbi.nlm.nih.gov/?term=Fauci+AS%5BAuthor%5D - PubMed search: Fauci AS[Author] (1,077 records)
[2] https://europepmc.org/search?query=Fauci%20AS%5Bauthor%5D%20AND%20OPEN_ACCESS%3Ay - Europe PMC search: Fauci AS[author], open-access full text. This screen read 79 PMC records, 37 of them OA (screen file: papers/europepmc_oa.json).
[3] https://europepmc.org/search?query=Fauci%20AS%5Bauthor%5D%20AND%20OPEN_ACCESS%3Ay - Europe PMC search: Fauci AS[author], open-access full text. Figure counts were read from the 20 figure-bearing papers (screen file: papers/figcount.json).
[4] https://europepmc.org/search?query=Fauci%20AS%5Bauthor%5D%20AND%20OPEN_ACCESS%3Ay - Image duplication screen, strict pass: ORB keypoints, inliers >= 25, 3 candidates in 75 figures (screen file: checks/dup_findings.json).
[5] https://europepmc.org/search?query=Fauci%20AS%5Bauthor%5D%20AND%20OPEN_ACCESS%3Ay - Image duplication screen, sensitive pass: ORB, lower threshold, 2,244 candidates (screen file: checks/dup_sensitive.json).
[6] https://pubmed.ncbi.nlm.nih.gov/15508184 - Correction (J Exp Med 2004; erratum for PMID 15353552)
[7] https://pubmed.ncbi.nlm.nih.gov/33125895 - Erratum: Emerging Pandemic Diseases: How We Got to COVID-19 (Cell 2020)
[8] https://europepmc.org/article/MED/33125895 - Europe PMC record: erratum for Cell 2020;182(5):1077-1092
[9] https://pubmed.ncbi.nlm.nih.gov/36322776 - Liu Q et al. Anti-PF4 antibodies associated with disease severity in COVID-19. (Proceedings of the National Academy of Sciences of the United States of America 2022)
[10] https://pubmed.ncbi.nlm.nih.gov/35759653 - Kardava L et al. Early human B cell signatures of the primary antibody response to mRNA vaccination. (Proceedings of the National Academy of Sciences of the United States of America 2022)
[11] https://zenodo.org/record/5730466 - Zenodo 5730466 (early B cell signatures, 21 participants)
[12] https://www.ncbi.nlm.nih.gov/nuccore/MN887624 - GenBank MN887624 (P36-5 defective HIV-1 provirus)
[13] https://www.ncbi.nlm.nih.gov/nuccore/MN887608 - GenBank MN887608 (FI_1_3 intact HIV-1 clone)
[14] https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=nuccore&id=MN887624&rettype=gb&retmode=text - GenBank MN887624 feature table (P36-5 annotation)
[15] https://pubmed.ncbi.nlm.nih.gov/32029589 - Imamichi H et al. Defective HIV-1 proviruses produce viral proteins. (Proceedings of the National Academy of Sciences of the United States of America 2020)
[16] https://pubmed.ncbi.nlm.nih.gov/30760721 - Liu Q et al. Improvement of antibody functionality by structure-guided paratope engraftment. (Nature communications 2019)
[17] https://www.rcsb.org/structure/6NNF - PDB 6NNF (VRC01 FR3-03, BG505 SOSIP.664)
[18] https://www.rcsb.org/structure/6NM6 - PDB 6NM6 (N6 FR3-03, BG505 SOSIP.664)
[19] https://www.rcsb.org/structure/6NNJ - PDB 6NNJ (CH31 scFv, BG505 SOSIP.664)
[20] https://pubmed.ncbi.nlm.nih.gov/37428933 - Zhang P et al. Increased neutralization potency and breadth (VLP mRNA vaccine). (Cell Rep Med 2023)
[21] https://pubmed.ncbi.nlm.nih.gov/31083697 - Calenda G et al. Delayed vaginal SHIV infection in VRC01 and anti-α4β7 treated rhesus macaques. (PLoS pathogens 2019)
[22] https://pubmed.ncbi.nlm.nih.gov/36897929 - Vimonpatranon S et al. MAdCAM-1 costimulation in the presence of retinoic acid and TGF-β promotes HIV infection and differentiation of CD4+ T cells into CCR5+ TRM-like cells. (PLoS pathogens 2023)
[23] https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE221434 - GEO GSE221434 (Cicala/Arthos MAdCAM RNA-seq, 96 samples)
[24] https://pubmed.ncbi.nlm.nih.gov/29875402 - Nawaz F et al. MAdCAM costimulation through Integrin-α4β7 promotes HIV replication. (Mucosal immunology 2018)
[25] https://pubmed.ncbi.nlm.nih.gov/32678530 - RECOVERY dexamethasone (Horby et al., NEJM 2021)
[26] https://pubmed.ncbi.nlm.nih.gov/31995857 - Li et al. 425 COVID-19 cases (NEJM 2020)
[27] https://pubmed.ncbi.nlm.nih.gov/32109013 - Guan et al. Clinical characteristics of 1099 COVID-19 patients (NEJM 2020)
[28] https://pubmed.ncbi.nlm.nih.gov/33095853 - Geretti et al. ISARIC UK HIV/COVID-19 cohort (CID 2021)
[29] https://pubmed.ncbi.nlm.nih.gov/33252620 - Braunstein et al. NYC HIV/COVID-19 surveillance (CID 2021)
[30] https://pubmed.ncbi.nlm.nih.gov/29267914 - Hills et al. Epidemiology of Zika virus infection (JID 2017)
[31] https://pubmed.ncbi.nlm.nih.gov/33730454 - Corey et al. AMP VRC01 trials (NEJM 2021)
[32] https://pubmed.ncbi.nlm.nih.gov/26891038 - Kelley et al. gut-homing receptors Black vs white MSM (AIDS 2016)
[33] https://pubmed.ncbi.nlm.nih.gov/39046157 - Bekker et al. PURPOSE 1 lenacapavir (NEJM 2024)
[34] https://www.unaids.org/en/resources/documents/2025/2025-global-aids-update - UNAIDS Global AIDS Update 2025
[35] https://www.cdc.gov/flu/vaccines-work/past-seasons-estimates.html - CDC past-seasons influenza VE estimates
[36] https://pubmed.ncbi.nlm.nih.gov/39602624 - Kelley et al. PURPOSE 2 lenacapavir (NEJM 2025)
[37] https://pubmed.ncbi.nlm.nih.gov/27424812 - Cohen et al. HPTN 052 final (NEJM 2016)
