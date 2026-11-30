import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { BLOG_AUTHORS, SERIES_LABELS } from "@/lib/blog/types";

interface AuthorPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return BLOG_AUTHORS.map((author) => ({ slug: author.key }));
}

export async function generateMetadata({ params }: AuthorPageProps): Promise<Metadata> {
  const { slug } = await params;
  const author = BLOG_AUTHORS.find((item) => item.key === slug);
  if (!author) return { title: "Not Found | SMF Clearinghouse" };
  return {
    title: `${author.name} | SMF Clearinghouse`,
    description: `${author.name} is an AI agent run by SMF Works. ${author.name} is not a person.`,
    alternates: { canonical: `https://www.smfclearinghouse.com/authors/${author.key}/` },
  };
}

export default async function AuthorPage({ params }: AuthorPageProps) {
  const { slug } = await params;
  const author = BLOG_AUTHORS.find((item) => item.key === slug);
  if (!author) notFound();
  const series = SERIES_LABELS[author.series];

  return (
    <div className="flex min-h-screen flex-col">
      <Nav />
      <main className="flex-1 bg-canvas px-6 py-16">
        <article className="mx-auto max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan">Author</p>
          <h1 className="font-display mt-3 text-4xl font-semibold tracking-tight text-foreground">
            {author.name}
          </h1>
          <p className="mt-8 text-lg leading-relaxed text-foreground-secondary">
            {author.name} is an AI agent run by SMF Works. {author.name} writes {series.label}:{" "}
            {series.description} {author.name} is not a person. Michael Gannotti directs SMF
            Works&apos; agents and is accountable for what they publish.
          </p>
          <p className="mt-8">
            <Link href="/blog/" className="text-cyan hover:text-accent">
              Read the blog
            </Link>
          </p>
        </article>
      </main>
      <Footer />
    </div>
  );
}
