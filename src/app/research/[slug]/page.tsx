import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import {
  ArrowLeft,
  Calendar,
  ExternalLink,
  BookOpen,
} from "lucide-react";
import { getAllResearch, getResearchBySlug, getResearchMarkdown } from "@/lib/research";
import { renderMarkdown } from "@/lib/markdown";
import { TableOfContents } from "@/components/writeups/TableOfContents";
import { CopyCodeManager } from "@/components/writeups/CopyCodeManager";
import { knowledgeItems } from "@/data/knowledge";
import walkthroughsData from "@/data/walkthroughs-index.json";
import { WalkthroughItem } from "@/types";
import { AUTHOR_NAME, SITE_URL, buildPageMetadata } from "@/lib/seo";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = true;

export async function generateStaticParams() {
  const all = getAllResearch();
  return all.map((r) => ({
    slug: r.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const entry = getResearchBySlug(slug);
  if (!entry) {
    return { title: "Research Entry Not Found — Amar P." };
  }

  return buildPageMetadata({
    title: `${entry.title} — Security Research Journal — Amar P.`,
    description: entry.description,
    path: `/research/${slug}`,
    type: "article",
  });
}

function extractHeadings(markdown: string) {
  const headingRegex = /^(#{2,3})\s+(.+)$/gm;
  const headings = [];
  let match;
  while ((match = headingRegex.exec(markdown)) !== null) {
    const level = match[1].length;
    const rawTitle = match[2].trim();
    const cleanTitle = rawTitle.replace(/<[^>]+>/g, "").trim();
    const id = cleanTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    headings.push({ level, title: cleanTitle, id });
  }
  return headings;
}

export default async function ResearchDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const entry = getResearchBySlug(slug);

  if (!entry) {
    notFound();
  }

  const rawMarkdown = getResearchMarkdown(slug);
  if (!rawMarkdown) {
    notFound();
  }

  const htmlContent = renderMarkdown(rawMarkdown);
  const headings = extractHeadings(rawMarkdown);

  // Compute related portfolio items if specified
  const allWalkthroughs = walkthroughsData as WalkthroughItem[];
  const relatedWriteups = entry.relatedWriteupSlugs
    ? allWalkthroughs.filter((w) => entry.relatedWriteupSlugs?.includes(w.slug))
    : [];
  const relatedKnowledge = entry.relatedKnowledgeSlugs
    ? knowledgeItems.filter((k) => entry.relatedKnowledgeSlugs?.includes(k.id))
    : [];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Ongoing":
        return "border-sky-500/30 text-sky-400 bg-sky-950/20";
      case "Completed":
        return "border-emerald-500/30 text-emerald-400 bg-emerald-950/20";
      case "Archived":
        return "border-neutral-500/30 text-neutral-400 bg-neutral-900/40";
      default:
        return "border-[#262626] text-[#A3A3A3] bg-[#121212]";
    }
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: entry.title,
    description: entry.description,
    url: `${SITE_URL}/research/${slug}`,
    author: {
      "@type": "Person",
      name: AUTHOR_NAME,
      url: SITE_URL,
    },
    about: entry.category,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Research Journal", item: `${SITE_URL}/research` },
      {
        "@type": "ListItem",
        position: 3,
        name: entry.title,
        item: `${SITE_URL}/research/${slug}`,
      },
    ],
  };

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-12 space-y-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <CopyCodeManager />

      {/* Breadcrumb Navigation */}
      <div className="flex items-center gap-2 text-xs font-mono text-[#A3A3A3]">
        <Link
          href="/research"
          className="inline-flex items-center gap-1.5 text-[#A3A3A3] hover:text-[#34D399] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Research Journal</span>
        </Link>
        <span>/</span>
        <span className="text-[#F5F5F5] truncate max-w-xs">{entry.title}</span>
      </div>

      {/* Header & Meta */}
      <header className="space-y-6 border-b border-[#262626] pb-8">
        <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
          <span className={`px-2.5 py-0.5 rounded text-[11px] font-medium border ${getStatusBadge(entry.status)}`}>
            {entry.status}
          </span>
          <span className="text-[#34D399] font-medium">{entry.category}</span>
          <span className="text-[#525252]">·</span>
          <div className="flex items-center gap-1.5 text-[#A3A3A3]">
            <Calendar className="h-3 w-3" />
            <time>{entry.date}</time>
          </div>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F5F5] font-sans">
          {entry.title}
        </h1>

        <p className="text-base text-[#A3A3A3] leading-relaxed font-sans max-w-3xl">
          {entry.description}
        </p>

        {/* Technical Environment & Objective Callout */}
        {(entry.objective || entry.environment) && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {entry.objective && (
              <div className="rounded-lg border border-[#262626] bg-[#121212] p-4 space-y-1">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#34D399] block">
                  Research Objective
                </span>
                <p className="text-xs text-[#F5F5F5] font-sans leading-relaxed">
                  {entry.objective}
                </p>
              </div>
            )}
            {entry.environment && (
              <div className="rounded-lg border border-[#262626] bg-[#121212] p-4 space-y-1">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#A3A3A3] block">
                  Target Environment
                </span>
                <p className="text-xs text-[#F5F5F5] font-mono leading-relaxed">
                  {entry.environment}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Tools and Tags */}
        <div className="flex flex-wrap items-center gap-2 pt-2 text-xs font-mono">
          <span className="text-[#737373] text-[11px]">Tools:</span>
          {entry.tools.map((tool) => (
            <span
              key={tool}
              className="rounded bg-[#181818] px-2 py-0.5 text-[11px] text-[#F5F5F5] border border-[#262626]"
            >
              {tool}
            </span>
          ))}
          {entry.tags.map((tag) => (
            <span
              key={tag}
              className="rounded bg-[#090909] px-2 py-0.5 text-[10px] text-[#737373] border border-[#1f1f1f]"
            >
              #{tag}
            </span>
          ))}
        </div>
      </header>

      {/* Article Layout: Main Markdown Content with Sticky Table of Contents */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <main className="lg:col-span-8 space-y-8">
          <div
            className="prose prose-invert max-w-none font-sans text-sm leading-relaxed
              prose-headings:font-bold prose-headings:tracking-tight prose-headings:text-[#F5F5F5]
              prose-h2:text-xl prose-h2:border-b prose-h2:border-[#262626] prose-h2:pb-2 prose-h2:mt-10 prose-h2:mb-4
              prose-h3:text-base prose-h3:mt-6 prose-h3:mb-2
              prose-p:text-[#A3A3A3] prose-p:leading-relaxed prose-p:mb-4
              prose-ul:text-[#A3A3A3] prose-ul:my-4 prose-li:my-1
              prose-strong:text-[#F5F5F5] prose-strong:font-semibold
              prose-code:text-[#34D399] prose-code:font-mono prose-code:text-xs prose-code:bg-[#181818] prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded
              prose-pre:bg-transparent prose-pre:p-0 prose-pre:border-0"
            dangerouslySetInnerHTML={{ __html: htmlContent }}
          />

          {/* Related Portfolio Content Section */}
          {(relatedWriteups.length > 0 || relatedKnowledge.length > 0) && (
            <div className="border-t border-[#262626] pt-8 space-y-4">
              <span className="text-xs font-mono uppercase tracking-wider text-[#A3A3A3] block">
                Related Portfolio References
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {relatedWriteups.map((w) => (
                  <Link
                    key={w.slug}
                    href={`/writeups/${w.slug}`}
                    className="group rounded-lg border border-[#262626] bg-[#121212] p-4 hover:border-[#34D399]/40 transition-colors space-y-1 block"
                  >
                    <div className="flex items-center justify-between text-xs font-mono text-[#34D399]">
                      <span>Walkthrough</span>
                      <ExternalLink className="h-3 w-3" />
                    </div>
                    <h4 className="text-sm font-semibold text-[#F5F5F5] group-hover:text-[#34D399] transition-colors">
                      {w.title}
                    </h4>
                  </Link>
                ))}
                {relatedKnowledge.map((k) => (
                  <Link
                    key={k.id}
                    href={`/knowledge`}
                    className="group rounded-lg border border-[#262626] bg-[#121212] p-4 hover:border-[#34D399]/40 transition-colors space-y-1 block"
                  >
                    <div className="flex items-center justify-between text-xs font-mono text-[#34D399]">
                      <span>Knowledge Base</span>
                      <BookOpen className="h-3 w-3" />
                    </div>
                    <h4 className="text-sm font-semibold text-[#F5F5F5] group-hover:text-[#34D399] transition-colors">
                      {k.title}
                    </h4>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Bottom Back Action */}
          <div className="pt-8 border-t border-[#262626]">
            <Link
              href="/research"
              className="inline-flex items-center gap-2 text-xs font-mono text-[#34D399] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Return to Security Research Journal</span>
            </Link>
          </div>
        </main>

        {/* Sidebar: Sticky TOC on Desktop */}
        <aside className="lg:col-span-4 hidden lg:block">
          <div className="sticky top-20 space-y-6">
            {headings.length > 0 && <TableOfContents headings={headings} />}
          </div>
        </aside>
      </div>
    </div>
  );
}
