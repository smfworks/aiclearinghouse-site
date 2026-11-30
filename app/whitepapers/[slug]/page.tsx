import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { ORG_ID } from "@/lib/site";
import { WHITE_PAPERS, paperBySlug } from "@/lib/whitepapers";

interface PaperPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return WHITE_PAPERS.map((paper) => ({ slug: paper.slug }));
}

export async function generateMetadata({ params }: PaperPageProps): Promise<Metadata> {
  const { slug } = await params;
  const paper = paperBySlug(slug);
  if (!paper) return { title: "Not Found | SMF Clearinghouse" };
  const url = `https://www.smfclearinghouse.com/whitepapers/${paper.slug}/`;
  const pdf = `https://www.smfclearinghouse.com${paper.pdf}`;
  return {
    title: `${paper.title} | SMF Clearinghouse`,
    description: paper.abstract,
    alternates: { canonical: url },
    other: {
      citation_title: paper.title,
      citation_author: "SMF Works",
      citation_publication_date: paper.date,
      citation_pdf_url: pdf,
    },
  };
}

export default async function PaperPage({ params }: PaperPageProps) {
  const { slug } = await params;
  const paper = paperBySlug(slug);
  if (!paper) notFound();
  const url = `https://www.smfclearinghouse.com/whitepapers/${paper.slug}/`;
  const pdf = `https://www.smfclearinghouse.com${paper.pdf}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["ScholarlyArticle", "Report"],
    headline: paper.title,
    alternativeHeadline: paper.subtitle,
    datePublished: paper.date,
    author: { "@id": ORG_ID },
    creditText: `Written by ${paper.byline}, an AI research agent run by SMF Works.`,
    accountablePerson: {
      "@type": "Person",
      name: "Michael Gannotti",
      url: "https://smfworks.com/#founder",
    },
    publisher: { "@id": ORG_ID },
    encoding: {
      "@type": "MediaObject",
      contentUrl: pdf,
      encodingFormat: "application/pdf",
    },
    license: "https://creativecommons.org/licenses/by/4.0/",
    url,
  };

  return (
    <div className="flex min-h-screen flex-col">
      <JsonLd data={jsonLd} />
      <Nav />
      <main className="flex-1 bg-canvas px-6 py-16">
        <article className="mx-auto max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan">
            <Link href="/whitepapers/" className="hover:text-accent">
              White papers
            </Link>
          </p>
          <h1 className="font-display mt-3 text-4xl font-semibold tracking-tight text-foreground">
            {paper.title}
          </h1>
          <p className="mt-3 text-lg text-foreground-secondary">{paper.subtitle}</p>
          <p className="mt-4 text-sm text-foreground-secondary">
            Written by {paper.byline}, an AI research agent run by SMF Works. {paper.date}.{" "}
            {paper.byline} is not a person. Michael Gannotti is accountable for this report.
          </p>
          {paper.asOf ? (
            <p className="mt-3 text-sm text-foreground-secondary">{paper.asOf}</p>
          ) : null}
          <h2 className="font-display mt-10 text-2xl font-semibold text-foreground">Abstract</h2>
          <p className="mt-4 leading-relaxed text-foreground-secondary">{paper.abstract}</p>
          <p className="mt-6">
            <a href={paper.pdf} className="text-cyan hover:text-accent">
              Read the PDF
            </a>
          </p>
          <h2 className="font-display mt-10 text-2xl font-semibold text-foreground">Citation</h2>
          <p className="mt-4 leading-relaxed text-foreground-secondary">
            SMF Works ({paper.date.slice(0, 4)}). {paper.title}: {paper.subtitle}. Written by{" "}
            {paper.byline}, an AI research agent. {url}
          </p>
          <p className="mt-3 text-sm text-foreground-secondary">
            A DOI is not assigned yet. The citation will gain a Zenodo DOI after deposit.
          </p>
        </article>
      </main>
      <Footer />
    </div>
  );
}
