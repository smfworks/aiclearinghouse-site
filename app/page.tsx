import Link from "next/link";
import { ArrowRight, BookOpen, FolderGit2 } from "lucide-react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata = {
  title: "SMF Clearinghouse — The SMF Works AI Field Journal",
  description:
    "AI R&D at the intersection of human-AI interaction and personal and organizational transformation: tested, cited dispatches and open-source tools, templates, and benchmarks from SMF Works.",
};

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Nav />
      <main className="bg-rd-hero relative flex flex-1 items-center overflow-hidden px-6 py-24 sm:py-32">
        {/* Precision coordinate grid & subtle micro-grain */}
        <div
          className="bg-rd-grid pointer-events-none absolute inset-0"
          aria-hidden="true"
        />
        <div
          className="bg-grain pointer-events-none absolute inset-0"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-start text-left">
          {/* Eyebrow signal marker */}
          <div className="mb-8 inline-flex items-center gap-2.5 rounded-sm border border-hairline-strong/80 bg-panel px-3.5 py-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
            <span
              className="signal-pulse h-2 w-2 rounded-full bg-accent"
              aria-hidden="true"
            />
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-foreground-secondary">
              SMF Works · AI R&amp;D Field Journal
            </span>
          </div>

          <h1 className="font-display text-balance text-5xl font-bold tracking-[-0.035em] text-foreground sm:text-6xl md:text-7xl md:leading-[1.04]">
            SMF Clearinghouse
          </h1>

          <div
            className="hairline-signal mt-7 h-px w-40 opacity-85"
            aria-hidden="true"
          />

          <p className="text-pretty mt-8 max-w-2xl text-lg leading-[1.8] text-foreground-secondary sm:text-[1.15rem]">
            Applied AI R&amp;D from the SMF Works lab, examining the
            intersection of human-AI interaction and personal and organizational
            transformation in the age of autonomous AI. Most mornings we publish
            tested, cited dispatches from running live autonomous agent systems—what
            held up, what broke, and the exact architectures that earned a place
            in production. Every dispatch is backed by code built in the open:
            explore SMF Projects for the open-source tools, agent templates, and
            reproducible benchmarks behind the research.
          </p>

          <div className="mt-11 flex flex-wrap items-center justify-start gap-4">
            <Link
              href="/blog"
              className="btn-signal group inline-flex items-center gap-2.5 rounded-md px-6 py-3.5 text-sm font-semibold tracking-wide transition-all duration-200 hover:-translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
            >
              <BookOpen className="h-4 w-4 stroke-[2.25]" aria-hidden="true" />
              <span>Read the blog</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/projects"
              className="btn-surface group inline-flex items-center gap-2.5 rounded-md border border-hairline-strong px-6 py-3.5 text-sm font-semibold tracking-wide text-foreground transition-all duration-200 hover:-translate-y-px hover:border-cyan/55 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
            >
              <FolderGit2 className="h-4 w-4 text-cyan" aria-hidden="true" />
              <span>See the projects</span>
              <ArrowRight
                className="h-4 w-4 text-foreground-tertiary transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-cyan"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div
            className="mt-16 flex w-full flex-wrap items-center justify-start gap-x-6 gap-y-2 border-t border-hairline/70 pt-7 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground-tertiary"
            aria-hidden="true"
          >
            <span>Human-AI Interaction</span>
            <span className="text-cyan/60">·</span>
            <span>Autonomous Systems R&amp;D</span>
            <span className="text-accent/60">·</span>
            <span>Open Benchmarks</span>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
