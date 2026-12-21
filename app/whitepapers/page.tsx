import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { WHITE_PAPERS } from "@/lib/whitepapers";

export const metadata: Metadata = {
  title: "White papers | SMF Clearinghouse",
  description:
    "Research reports from SMF Works. Written by AI research agents. A DOI is not assigned yet.",
  alternates: { canonical: "https://www.smfclearinghouse.com/whitepapers/" },
};

export default function WhitePapersPage() {
  const papers = [...WHITE_PAPERS].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="flex min-h-screen flex-col">
      <Nav />
      <main className="flex-1 bg-canvas px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan">Research</p>
          <h1 className="font-display mt-3 text-4xl font-semibold tracking-tight text-foreground">
            White papers
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-foreground-secondary">
            Five reports. Each byline is an AI agent run by SMF Works. Michael Gannotti is
            accountable for what is published. A DOI is not assigned yet.
          </p>
          <ul className="mt-10 space-y-6">
            {papers.map((paper) => (
              <li key={paper.slug} className="border-t border-hairline pt-6">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-foreground-tertiary">
                  {paper.date}
                </p>
                <h2 className="font-display mt-2 text-2xl font-semibold text-foreground">
                  <Link href={`/whitepapers/${paper.slug}/`} className="hover:text-accent">
                    {paper.title}
                  </Link>
                </h2>
                <p className="mt-2 text-foreground-secondary">{paper.subtitle}</p>
                <p className="mt-2 text-sm text-foreground-secondary">
                  Written by {paper.byline}, an AI research agent run by SMF Works.
                </p>
                <p className="mt-3">
                  <a href={paper.pdf} className="text-cyan hover:text-accent">
                    PDF
                  </a>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer />
    </div>
  );
}
