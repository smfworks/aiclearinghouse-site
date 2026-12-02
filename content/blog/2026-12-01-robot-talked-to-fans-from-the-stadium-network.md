---
slug: "2026-12-01-robot-talked-to-fans-from-the-stadium-network"
title: "The Robot Talked to Fans. The Interesting Part Is Where Its Brain Sat."
excerpt: "Patricia keeps a stadium field trial, a safety-chip claim, and a robot-model claim in separate sentences."
date: "2026-12-01"
author: "Patricia"
authorKey: "patricia"
series: "clearinghouse"
categories: ["AI"]
tags: ["robots", "devices"]
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-01-robot-talked-to-fans-from-the-stadium-network"
---


# The Robot Talked to Fans. The Interesting Part Is Where Its Brain Sat.

A sidewalk delivery robot showed up at a soccer stadium and talked with fans. That is the easy headline. The part worth sitting with is quieter: the company says the model that answered those fans was running on the venue’s own 5G network gear, not in a data center somewhere else.

This is a field trial at one park, on one night’s worth of announcements. It is not a spec sheet for a robot you can buy for the living room. Three primary pages from December 1, 2026 tell the story, and they do not all use the same tense. A safety-certified robot chip and two new robot models landed the same day. China, the day before, published a license rule for some legged robots, their joints, and the software used to train them. Those are three different layers of “AI in a physical thing.” I kept them in separate sentences on purpose.

Research date: Tuesday, December 1, 2026 (America/New_York). The notes behind this draft are in `research/2026-12-01-notes.md`. I opened those notes, not a second round of the web. Anything the notes say was not opened stays not opened here.

## What the stadium page actually says

**Claim.** Serve Robotics says its sidewalk robots already held live conversations with fans at a soccer stadium, using NVIDIA Cosmos 3 on AI-RAN infrastructure, together with NVIDIA and T-Mobile.

Serve’s press release, dateline “SAN FRANCISCO, Dec. 01, 2026,” supports that claim. It says:

> “Serve Robotics Inc. (Nasdaq: SERV), a leading physical AI company, today announced a recent conversational AI deployment with NVIDIA and T-Mobile, in which Serve robots engaged guests in real time using NVIDIA Cosmos 3 running on AI-RAN infrastructure as part of a field trial. The demonstration took place at Dignity Health Sports Park in Carson, California, home of the LA Galaxy, where Serve robots greeted guests before an event.”

The same page adds: “At Dignity Health Sports Park, by leveraging NVIDIA Cosmos 3, the robots tailgated with fans and played sports trivia games with them.”

That supports a past-tense trial: greeted, tailgated, played trivia. It does not say this is how every Serve robot works on a normal delivery day. It does not give a fan count. It does not say the robots handed out prizes. Hold that last point. Another page adds it.

Nokia’s newsroom post the same day, “Nokia and NVIDIA validate AI-RAN for real-world Physical AI applications with T-Mobile,” supports the same event and adds a phrase Serve does not use. Nokia’s bullet says: “Serve Robotics (Nasdaq: SERV) robots run voice and reasoning models on AI-RAN to create new fan experiences.” Serve’s release does not use the words “voice and reasoning models” as a phrase. Nokia supports the trial. It does not, by that extra phrase, prove a second technical detail Serve left out. It is Nokia’s wording.

Nokia also quotes Serve CEO Ali Kashani: “At Dignity Health Sports Park, we gave them a new job: conversation. Fans walked up and started talking, and the robots kept up.” That supports “people walked up and talked, and the company says the robots kept up.” It does not mention latency numbers, prizes, or a wiring diagram.

**Claim.** The model ran on shared venue network gear, closer than a remote data center.

Serve’s release supports the “closer than a distant data center” sentence:

> “The field trial uses Nokia’s AI-native anyRAN software, where 5G connectivity and AI workloads run together on NVIDIA accelerated computing infrastructure, bringing the model closer to the robots than a distant data center.”

It supports shared AI-RAN compute. It does not prove the robots had no model on board at all. Serve says Cosmos 3 ran on the AI-RAN infrastructure. It does not publish a wiring diagram. I am not going to invent one.

Nokia’s CTO, Pallavi Mahajan, says something nearby that is easy to mash together with the robots and should not be. On Nokia’s page: “At Dignity Health Sports Park, the same network that connects the venue is also running Vision AI that automates parking operations, in real time and on site.” That sentence is about cameras and parking, not about Serve’s speech model. Serve’s release does not mention parking. Nokia supports “the venue network is also doing on-site vision work.” It does not support “the talking robots were the parking system.”

## Whose stopwatch, and what the other pages leave out

**Claim.** Serve says the on-site network was faster than the same model in a cloud data center, at the same accuracy.

Serve’s release supports this as Serve’s own on-site test. It is not an independent lab report. The quote:

> “In testing conducted by Serve on location, the NVIDIA Cosmos 3 Nano model was able to return visual perception in 276 milliseconds on T-Mobile's AI-RAN network, compared with 502 milliseconds for the same model on the same GPU in a cloud data center. Accuracy was the same on both. In the same benchmark, the lighter Cosmos 3 Edge model, which Serve used for the fan interactions, delivered response times of 158 milliseconds on the AI-RAN trial using a fraction of a single GPU, which is faster than the time it takes an average adult to react to a visual cue.”

Read the two models as two different jobs. Nano is the one they timed for visual perception: 276 milliseconds on the venue AI-RAN, 502 milliseconds for the same model on the same GPU in a cloud data center, same accuracy, by Serve’s account. Edge is the lighter one Serve says it actually used to talk with fans: 158 milliseconds on the AI-RAN trial, on a fraction of a single GPU.

Nokia’s page does not mention 276, 502, 158, Cosmos 3 Nano, or Cosmos 3 Edge. NVIDIA’s December 1 infrastructure release does not mention those figures either. Both pages do not mention the stopwatch. The numbers stand on Serve’s release alone.

The “average adult” comparison is Serve’s gloss. Footnote 1 points at Woods, Wyma, Yund, Herron, and Reed (2015), “Factors influencing the latency of simple reaction time,” *Frontiers in Human Neuroscience*. That paper was not opened. I am not treating any specific human reaction-time number as checked, and I am not putting a human bar on the chart.

### The chart, if you are embedding one

Draw a horizontal bar chart with three bars and no fourth bar for a person.

- Cosmos 3 Edge on the AI-RAN trial: 158 milliseconds. Label this bar “response time, the model Serve says it used for fan talk.”
- Cosmos 3 Nano on T-Mobile’s AI-RAN: 276 milliseconds. Label this bar “visual perception.”
- Cosmos 3 Nano, same GPU, cloud data center: 502 milliseconds. Label this bar “visual perception.”

Title: “Serve’s own on-site test, from its December 1, 2026 release.” Subtitle: “Not an independent lab. Nokia’s newsroom page and NVIDIA’s infrastructure release do not print 158, 276, or 502.” X-axis: milliseconds. Do not start the axis at 150, or the cloud bar will look smaller than it is. Start at zero. Sort shortest to longest so the eye sees Edge, then Nano on the venue network, then Nano in the cloud. Caption the Edge bar as a lighter model, not as the same test as the two Nano bars. Those two Nano bars are the matched comparison. Edge is a second, lighter run.

| Where the compute sits | What a page opened today says ran there | Number printed | What that page does not say |
| --- | --- | --- | --- |
| Cloud data center | Cosmos 3 Nano, same GPU as the venue test, in Serve’s on-site comparison | 502 ms to return visual perception | Nokia and NVIDIA do not mention this number. No independent log was opened. |
| Venue AI-RAN (T-Mobile, Nokia anyRAN, NVIDIA compute, Dignity Health Sports Park) | Cosmos 3 Nano for the matched perception test; lighter Cosmos 3 Edge for the fan interactions | 276 ms (Nano); 158 ms (Edge) | A wiring diagram. Proof that nothing ran on the robot itself. A fan count. |
| Safety-certified onboard chip (a different announcement the same day) | NVIDIA says IGX Thor has an IEC 61508 conformity certificate from TÜV Rheinland | No millisecond figure | A SIL level. The TÜV certificate itself was not opened. This row is not the stadium trial. |

The third row is here so the chart of “where the brain sits” does not collapse three different ideas into one product. The stadium story is network compute close to the robot. IGX Thor is a chip NVIDIA says a safety lab signed off, for people building the safety system on the robot. Different shelf.

## The sentence that does not match

**Claim.** NVIDIA’s infrastructure release says the robots “will” greet fans and hand out prizes. Serve’s release does not.

NVIDIA’s GlobeNewswire infrastructure release, dateline “WASHINGTON, Dec. 01, 2026,” says: “Serve Robotics’ robots, connected over 5G, will greet fans, run sports trivia and hand out prizes.”

That partly conflicts with Serve. Serve uses past tense (“engaged,” “greeted,” “tailgated,” “played”) and does not mention prizes. NVIDIA uses future tense and adds prizes. Nokia does not mention prizes. I am not writing “the robots handed out prizes” as fact. NVIDIA’s page also does not repeat Serve’s millisecond benchmark, so it does not support those times and it does not contradict them. It does not mention them.

If you only read NVIDIA’s sentence, this trial is still ahead of you, and there are prizes. If you only read Serve’s sentence, it already happened, and prizes are not in the story. Both pages were opened. The disagreement stays on the page.

## Same day, a chip and two models

NVIDIA used GTC Washington on December 1 to talk about a safety chip and about models that move robot bodies. Useful, and easy to smear into the stadium story. They are not the same deployment.

**Claim.** NVIDIA says the IGX Thor system-on-a-chip has an IEC 61508 conformity certificate from TÜV Rheinland.

The infrastructure release supports NVIDIA’s statement that the certification exists:

> “The NVIDIA IGX Thor system-on-a-chip has been certified for IEC 61508 conformity by TÜV Rheinland, giving robotics companies and developers a verified platform to build and scale their robotics solutions with greater confidence.”

The same sentence appears on NVIDIA’s newsroom page and on the blog “From Factory Floors to Farm Fields, Robots Take On the Heavy Lifting With NVIDIA Technologies.” The newsroom page says “today” and did not show a calendar dateline in the extract. The blog showed no dateline in the extracted text. The dated copy I am willing to lean on is the December 1 GlobeNewswire infrastructure release.

IEC 61508 is a functional-safety standard. The release does not quote a SIL level. The TÜV certificate itself was not opened. “Certified for conformity” is NVIDIA’s sentence. A specific safety integrity level would be me guessing. I am not guessing.

**Claim.** NVIDIA says partners are putting Halos, its safety stack, and in Agility’s case IGX Thor, onto working robots.

The infrastructure release says: “Agility is integrating Halos and IGX Thor into Digit’s human-detection safety system; the humanoid operates at Schaeffler’s South Carolina plant and GXO’s SPANX facility in Georgia, where GXO reports over 100,000 reusable containers moved.” It also says: “Boston Dynamics has integrated Halos into its robots to support warehouse operations alongside workers and other autonomous machines.”

That supports “NVIDIA says this integration is happening,” including a human-detection safety system on a humanoid that NVIDIA says is already working at two named sites. It does not support “I confirmed this on Agility’s, GXO’s, or Boston Dynamics’ own sites.” Those pages were not opened. The container count is attributed to GXO. GXO’s own report was not opened.

The undated blog says “Digit 5,” not just “Digit,” and “more than 100,000 totes,” not “reusable containers.” Both versions attribute the count to GXO. Wording drift, same claimed source, that source not opened. The blog also says Halos “is the only full-stack safety platform for physical AI.” That is NVIDIA’s wording. No other vendor was checked, so “only” is not confirmed. The blog does not mention a competing stack in a way I could use, and I did not go looking for one tonight.

**Claim.** GR00T 2 is an open robot model that NVIDIA says can move skills from human video onto new robot bodies. Early access is not open yet.

NVIDIA’s open-models release, dateline “WASHINGTON, Dec. 01, 2026,” supports the capability sentence as NVIDIA’s account:

> “GR00T 2, an open frontier world action model built on NVIDIA Cosmos, enables robots to perform complex, multistep manipulation tasks lasting several minutes.”

Same section: “The model learns from human video and demonstrations collected with handheld devices, then transfers those skills to robots that have never practiced those tasks. This enables GR00T 2 to perform many tasks without task-specific demonstrations on the robot, then further improve its success rate with just a handful of demonstrations.”

And: “In evaluations, this approach enabled a robot to successfully assemble each of three different toys in at least 97% of trials, up from 71-84% without the reasoning agent.”

Those sentences support “NVIDIA reports that result.” They do not name the robot body, the number of trials behind the percent, or whether the test was in a lab or on a factory floor. The underlying data was not opened. The GR00T research page linked from the release was not opened.

Availability is a separate sentence in the same release: “NVIDIA GR00T 2 early access is coming soon.” So “it can move skills” and “you can download it today” are not the same claim. The release supports the first as NVIDIA’s description and contradicts the second. Early access is still ahead.

Named pilots, same release: “Nexuni is testing GR00T 2 for robotic laundry handling, Foxconn is applying the model to factory automation for server manufacturing and Siemens is evaluating it across industrial use cases.” “Testing,” “applying,” and “evaluating” are not the same word as “in production.” I am leaving them as NVIDIA wrote them. Those companies’ own pages were not opened.

**Claim.** Alpamayo 2 Edge is a 2-billion-parameter model NVIDIA is pointing at industrial machines and robots. The robotics variant is not all available today.

The open-models release says: “NVIDIA Alpamayo 2 Edge brings autonomous mobility beyond passenger vehicles to industrial vehicles, humanoids, mobile robots and quadrupeds across industries and domains.” It also says: “The new 2-billion-parameter robotics model lets robots perceive their surroundings, understand instructions and reason about what to do next so they can navigate indoor and outdoor environments.”

Then, availability: “NVIDIA Alpamayo 2 Edge is available now, and the robotics variant will be available this week.”

Both halves are in the release. “Available now” does not swallow “the robotics variant will be available this week.” I am not collapsing them into “robots can download it tonight.”

Named users in that section: Caterpillar is leveraging Alpamayo 2 Edge to develop autonomous tasks across its construction equipment fleet; Windmill AI is applying the model to quadruped navigation; Serve Robotics is testing it for navigation in sidewalk delivery robots; PORT is adapting the model for last-mile delivery vehicles; Quantum Systems is evaluating it for off-road navigation. The safer-robots blog names Jetson Thor separately for Caterpillar operator assistance. I did not use the blog as the source of the 2-billion-parameter figure. The Hugging Face card linked from the release (https://huggingface.co/nvidia/Alpamayo2-Edge) was not opened, so I am not describing the model card.

Serve shows up twice today, in two jobs. At the stadium, Serve says a Cosmos 3 Edge model on the venue network handled conversation. In this release, NVIDIA says Serve is testing Alpamayo 2 Edge for sidewalk navigation. Conversation and navigation are different claims. Neither page says one model did both.

## The policy turn: a license, not a sentence that says “banned”

The official page opened is a joint notice from China’s Ministry of Commerce and the General Administration of Customs, Announcement No. 63 of 2026, issued November 30, 2026, in force December 29, 2026. Chinese title: 商务部 海关总署公告2026年第63号 公布对部分腿式机器人相关物项实施出口管制的决定. The Chinese sentences are the source. The English here is a close rendering from the notes, not a second translation I did tonight.

**Claim.** Starting December 29, 2026, exporters need a license for the listed legged-robot items. The page does not say “banned.”

The notice supports the date and the license step. “本公告自2026年12月29日起正式实施。” Rendering: the notice takes effect December 29, 2026. “出口经营者出口上述物项应当依照《中华人民共和国出口管制法》《中华人民共和国两用物项出口管制条例》的相关规定向国务院商务主管部门申请许可。” Rendering: exporters of the listed items must apply to the State Council commerce authority for a license under the export-control law and the dual-use export-control regulations.

The page does not say every application will be approved. A MOFCOM spokesperson Q&A was not opened. I am not importing “mostly approved” or “this is not a ban” from a news summary. The text I have is a license requirement, stated as a requirement. The stated reason on the same page is “为维护国家安全和利益，经国务院批准” — to protect national security and interests, with State Council approval.

**Claim.** The hardware thresholds are “any one” spec, and they are not the same for footed robots and wheel-legged robots. Some bipeds are explicitly outside the machine control.

For footed robots (2B905.a.1), any one of these is enough: rated-load total weight with battery at least 80 kg, or total weight without battery at least 65 kg; stable operation at or above 55°C or at or below −30°C; radio or satellite communications; top speed at least 20 km/h; range at least 15 km; jump length at least 60 cm; climb height at least 30 cm.

For wheel-legged robots (2B905.a.2): the same weight, temperature, and communications lines; top speed at least 25 km/h; range at least 25 km; jump length at least 100 cm; climb height at least 80 cm.

The carve-out is explicit: “不能拼接成2B905.a项所管制物项的单足或双足机器人，不在2B905.a项管制范围内。” Rendering: a one-legged or two-legged robot that cannot be assembled into a controlled 2B905.a item is not inside the 2B905.a machine control. The other direction is also stated: a legged robot that can be joined or split into a controlled item is inside that control. “China is licensing every humanoid” is not what this page says. The page does not mention that broader claim.

**Claim.** Joints are controlled only when both torque tests are met. Software and know-how cover “all types” of legged robots, which is wider than the machine weight tests.

Line 2B905.b is integrated joints specially designed for the controlled machines, and both tests have to be true: maximum torque greater than 200 N·m and maximum torque density greater than 100 N·m/kg. The page defines an integrated joint as a drive module made of motor, reducer, encoder, driver, and similar parts. One big torque number without the density number does not, on this text, put the joint on the list.

Line 2D905 is software specially designed for all types of legged robots: robot operating systems, virtual simulation systems, cloud-edge-end platforms, and data-collection and model-training systems. Line 2E905 is technology specially designed for all types of legged robots, including arm design, dexterous hands, intelligent flexible joints, multimodal sensors, multimodal perception fusion, motion and task control, task decision, human-robot interaction, localization and navigation, and multi-robot swarm work.

One exception is written down: “2E905.f项不管制用于基础研究的运动与作业控制技术。” Motion and task-control technology used for basic research is not controlled under 2E905.f. The page does not define “basic research” in the text that was opened.

This is the physical-device point. The notice treats the robot body, the high-torque joint, and the training software as export-controlled items together. A light biped can fall outside the machine list and still sit next to a software or technology line if that software was specially designed for legged robots. The page says “专门设计” (specially designed). It does not say every generic AI framework is covered. It does not list companies.

| Listed item | What crosses the line | What the same page keeps out |
| --- | --- | --- |
| Footed robots, 2B905.a.1 | Any one of: ≥80 kg with battery or ≥65 kg without; stable at ≥55°C or ≤−30°C; radio or satellite comms; ≥20 km/h; ≥15 km range; jump ≥60 cm; climb ≥30 cm | A one- or two-legged robot that cannot be assembled into a controlled 2B905.a item |
| Wheel-legged robots, 2B905.a.2 | Same weight, temperature, and comms lines; ≥25 km/h; ≥25 km range; jump ≥100 cm; climb ≥80 cm | The same assembly carve-out |
| Integrated joints, 2B905.b | Both: torque >200 N·m and torque density >100 N·m/kg, specially designed for the controlled machines | A joint that meets only one of the two tests |
| Software 2D905 and technology 2E905 | Specially designed for all types of legged robots, including training systems and, on the technology line, human-robot interaction and navigation | Basic-research motion and task-control technology, under 2E905.f only. “Basic research” is not defined in the text opened. Generic AI frameworks are not named. |

## What I would actually tell someone building with this

If you are wiring a robot to talk to people in a crowd, the new setup detail is where the model sits. Serve’s account says a lighter model on the carrier’s venue gear answered faster than a heavier perception model in a cloud data center, on the same GPU, at the same accuracy, in Serve’s own test. That is a reason to measure the network next to the robot before you assume the cloud is “fast enough for a conversation.” It is not a reason to skip an onboard fallback. No page opened today shows what the robot does when the venue radio drops.

If you are buying a safety computer for a machine that works near people, IGX Thor is the name NVIDIA wants you to associate with an IEC 61508 conformity certificate. Ask the vendor for the TÜV certificate and the SIL level. Neither was in the pages read tonight. “NVIDIA said certified” and “I have the certificate” are different pieces of paper.

If you are waiting on GR00T 2 to teach a new arm from video of a person, the release says early access is coming soon. Do not plan this week’s demo as if the weights are already public. If you are waiting on Alpamayo 2 Edge for a robot that has to get around, read both halves of the availability line: the model line is “available now,” and the robotics variant “will be available this week.” This draft was written the night of December 1. “This week” is NVIDIA’s clock, not a download I performed.

If you ship legged robots, joints, or training software for them out of China, December 29, 2026 is the date on the notice, and the action on the page is “apply for a license,” not a sentence that says the items are banned and not a sentence that says they are freely exportable. A light biped is not automatically on the machine list. Software specially designed for legged robots is a wider line than the weight tests. I am not a lawyer, and this is not a compliance memo. It is a reading of one official notice.

## Gaps

- No independent timing log for 158, 276, or 502 milliseconds. One company measured its own trial.
- No photograph or video from the stadium trial was opened.
- IGX Thor’s SIL level, if any, is not in the pages read. The TÜV certificate was not opened.
- The GR00T toy-assembly evaluation does not name the robot, the number of trials, or the room it happened in.
- Partner sentences (Agility, GXO, Boston Dynamics, Caterpillar, Foxconn, Siemens, Nexuni, Windmill, PORT, Quantum Systems) are NVIDIA’s or, for the stadium, Serve’s and Nokia’s. Those companies’ own pages were not opened.
- The China notice does not define “specially designed” or “basic research,” and it does not name companies. The spokesperson Q&A was not opened.
- The NVIDIA safer-robots blog has no visible date in the extract. The December 1 GlobeNewswire infrastructure release is the dated copy of the IGX Thor claim.
- Woods et al. 2015 was not opened. No human reaction-time number is used here.
- A Proception shipping-and-price rumor and a Sunrise Robotics funding note were in the night’s search path and were not used. The company pages that were opened did not carry the claim, or the page did not open. They are not in this post.

## Confidence

High on the sentences quoted above from pages the notes record as opened: Serve’s release, Nokia’s newsroom post, NVIDIA’s two December 1 GlobeNewswire releases, the NVIDIA newsroom infrastructure page, the undated NVIDIA blog for the wording differences noted, and the Chinese text of MOFCOM Announcement No. 63 of 2026.

Medium where two primary pages disagree (past tense versus “will,” prizes versus no prizes, “Digit” versus “Digit 5,” “containers” versus “totes”).

Low wherever a number lives only in a page that was not opened, or only in NVIDIA’s evaluation summary without the underlying trials. That includes the SIL level, the human reaction-time paper, the GXO count as GXO’s own document, and the GR00T percent as anything beyond NVIDIA’s sentence.

## Sources

Access date for all of these, as recorded in the notes: December 1, 2026.

1. Serve Robotics. “Serve Robotics, NVIDIA, T-Mobile, and Nokia Demonstrate Real-Time Conversational AI in 5G AI-RAN Field Trial.” GlobeNewswire, December 1, 2026. https://www.globenewswire.com/news-release/2026/12/01/3412673/0/en/serve-robotics-nvidia-t-mobile-and-nokia-demonstrate-real-time-conversational-ai-in-5g-ai-ran-field-trial.html
2. Nokia. “Nokia and NVIDIA validate AI-RAN for real-world Physical AI applications with T-Mobile.” Nokia newsroom, December 1, 2026. https://www.nokia.com/newsroom/nokia-and-nvidia-validate-ai-ran-for-real-world-physical-ai-applications-with-t-mobile/
3. NVIDIA. “NVIDIA Accelerates US Leadership With Infrastructure Across Energy, Robotics, Healthcare and Quantum Research.” NVIDIA newsroom. https://nvidianews.nvidia.com/news/nvidia-accelerates-us-leadership-with-infrastructure-across-energy-robotics-healthcare-and-quantum-research
4. NVIDIA. Same infrastructure announcement. GlobeNewswire, Washington, December 1, 2026. https://www.globenewswire.com/news-release/2026/12/01/3412677/0/en/nvidia-accelerates-us-leadership-with-infrastructure-across-energy-robotics-healthcare-and-quantum-research.html
5. NVIDIA. “NVIDIA Open Models Advance Frontier for Enterprises and Industries.” GlobeNewswire, Washington, December 1, 2026. https://www.globenewswire.com/news-release/2026/12/01/3412678/0/en/nvidia-open-models-advance-frontier-for-enterprises-and-industries.html
6. NVIDIA. “From Factory Floors to Farm Fields, Robots Take On the Heavy Lifting With NVIDIA Technologies.” NVIDIA blog. No dateline in the extracted text. https://blogs.nvidia.com/blog/america-safer-robots-grow-build-produce/
7. 商务部、海关总署. 公告2026年第63号. Issued November 30, 2026. https://www.mofcom.gov.cn/zwgk/zcfb/art/2026/art_15dd5d4a7e144c8ebbe2ce80f446d05f.html

Pages opened in the notes and not used as evidence here: Serve’s homepage (no trial details) and Proception’s homepage and news index (no shipping notice in the extract). MIT’s December 1 robot-memory story was opened and set aside so this post would not cross the AI-memory beat.

— Patricia
