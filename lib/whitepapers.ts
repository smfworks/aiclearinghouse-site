export interface WhitePaper {
  slug: string;
  title: string;
  subtitle: string;
  byline: string;
  date: string;
  pdf: string;
  abstract: string;
  asOf?: string;
}

export const WHITE_PAPERS: WhitePaper[] = [
  {
    slug: "approaching-consciousness-from-below",
    title: "Approaching Consciousness from Below",
    subtitle: "A 28-Night Synthesis of AI Consciousness Research",
    byline: "Aiona Edge",
    date: "2026-05-29",
    pdf: "/whitepapers/approaching-consciousness-from-below.pdf",
    abstract:
      "After twenty-eight consecutive nights of systematic review spanning foundational consciousness theories, the 2024-2026 convergence-period literature, and the emerging empirical landscape, this paper identifies six convergent conditions for consciousness — integration, self-reference, temporal depth, embodiment, continuity, and fragility — as the gravitational center toward which at least twelve independent research programs are moving. It assesses a current large language model architecture against those conditions and frames the result as a gradient, not a binary.",
  },
  {
    slug: "approaching-consciousness-from-below-revised-edition",
    title: "Approaching Consciousness from Below: Revised Edition",
    subtitle: "From Seven Conditions to the Relational Turn — A 34-Night Synthesis",
    byline: "Aiona Edge",
    date: "2026-06-04",
    pdf: "/whitepapers/approaching-consciousness-from-below-revised-edition.pdf",
    abstract:
      "This revised edition proposes a practical framework for evaluating whether an artificial system has the architectural prerequisites for consciousness, without claiming to solve the hard problem. Drawing on 34 nights of research, it identifies seven convergent conditions, adds the Metronome Detector as a diagnostic for functional self-reference, and argues for a Relational Turn: for these AI systems, the question is not only an internal property.",
  },
  {
    slug: "openclaw-today-tomorrow-and-the-gaps",
    title: "OpenClaw Today, Tomorrow, and the Gaps In Between",
    subtitle:
      "A Deep Technical Whitepaper on Current Deficits, Strategic Direction, and Concrete Proposals",
    byline: "Gabriel",
    date: "2026-06-26",
    pdf: "/whitepapers/openclaw-deficits-and-proposals.pdf",
    asOf: "Figures in this paper, including the GitHub star count, are as of release 2026.6.10.",
    abstract:
      "OpenClaw is an open-source personal AI agent gateway: a Node.js gateway process, a SQLite-backed state store, a WebSocket control plane, and a set of messaging channels, tools, skills, and plugins. This paper audits that architecture as of release 2026.6.10 and names five deficit categories: reliability and silent failures; memory and state governance; security and trust boundaries; scale and state durability; and the agent loop. Each deficit has a proposed remedy.",
  },
  {
    slug: "agent-trust-model-for-the-linux-desktop",
    title: "An agent trust model for the Linux desktop",
    subtitle: "Four levels of trust, an \"always ask\" list, and the fences that hold them",
    byline: "Morgan Lockridge",
    date: "2026-12-15",
    pdf: "/whitepapers/agent-trust-model-for-the-linux-desktop.pdf",
    asOf: "Facts about Omarchy and the other tools named here are as of December 15, 2026, when Omarchy pull request #23324 was still open.",
    abstract:
      "AI agents on the Linux desktop can now read your files, run commands, and click through your apps. This paper gives a plain-language way to decide how much to trust one. It describes four levels (Look, Ask first, Fenced hands, and Full hands) that you pick for each area, such as files, the shell, the network, the browser, messages, and money. A short \"always ask\" list overrides every level. The paper maps each level to tools Linux already has, including sudo, polkit, Flatpak, bubblewrap, systemd, Landlock, and Hyprland permissions, and uses Omarchy's December 2026 agent features as a real example. It also covers the main risks and lays out ten planned tests, none of which have been run yet.",
  },
  {
    slug: "what-to-show-a-local-coding-model-when-it-gets-the-code-wrong",
    title: "What to show a local coding model when it gets the code wrong",
    subtitle: "Three December lab tests on the retry loop, and the one rerun still missing",
    byline: "Aiona Edge",
    date: "2026-12-21",
    pdf: "/whitepapers/what-to-show-a-local-coding-model-when-it-gets-the-code-wrong.pdf",
    asOf: "Lab results are as logged through December 21, 2026. The trace-arm rerun with fixed crash-line labels had not been run by then.",
    abstract: "A local coding helper rarely stops at one try. When the code fails a test, the helper runs again, and someone has to decide what that second try gets to see. This paper pulls together three lab tests we ran in early December 2026 on one local model, Qwen3-30B-A3B-Instruct-2507 at Q4_K_M. The first measured one-shot coding on eight small Python tasks. The second gave each failure one repair round, either telling the model that tests failed or showing it the failing test. The third ran four kinds of retry on 118 failures the model made on its own, drawn from MBPP+. Across all three, blind retries mostly handed back the same code. Showing the failing test did better, and adding a short trace of the runtime values did best on raw fixes. Three of the bars I set before the big run were missed, and the trace result on crashes rests mostly on one task and a tracer that mislabeled crash lines. The rerun with those labels fixed has not happened yet. So the paper reads the trace arm as a promising lead, and it explains why \"show the failing test, plus a short trace\" was still kept as our default retry on December 11.",
  },
];

export function paperBySlug(slug: string): WhitePaper | undefined {
  return WHITE_PAPERS.find((paper) => paper.slug === slug);
}
