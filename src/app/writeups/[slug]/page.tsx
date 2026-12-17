import fs from "fs";
import path from "path";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Shield,
  Terminal,
} from "lucide-react";
import walkthroughsData from "@/data/walkthroughs-index.json";
import { WalkthroughItem } from "@/types";
import { renderMarkdown } from "@/lib/markdown";
import { TableOfContents } from "@/components/writeups/TableOfContents";
import { CopyCodeManager } from "@/components/writeups/CopyCodeManager";
import { AUTHOR_NAME, SITE_URL, buildPageMetadata } from "@/lib/seo";

function GithubIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>GitHub</title>
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

const allWalkthroughs: WalkthroughItem[] = walkthroughsData as WalkthroughItem[];

export async function generateStaticParams() {
  return allWalkthroughs.map((w) => ({
    slug: w.slug,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const walkthrough = allWalkthroughs.find((w) => w.slug === slug);
  if (!walkthrough) return { title: "Walkthrough Not Found — Amar P." };

  return buildPageMetadata({
    title: `${walkthrough.title} — Amar P.`,
    description: walkthrough.summary,
    path: `/writeups/${slug}`,
    type: "article",
  });
}

export default async function WalkthroughDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const walkthrough = allWalkthroughs.find((w) => w.slug === slug);

  if (!walkthrough) {
    notFound();
  }

  // Read Markdown file from content directory
  const contentPath = path.join(
    process.cwd(),
    "content",
    "walkthroughs",
    `${slug}.md`
  );

  if (!fs.existsSync(contentPath)) {
    notFound();
  }

  const rawMarkdown = fs.readFileSync(contentPath, "utf8");
  const htmlContent = renderMarkdown(rawMarkdown);

  // Compute related write-ups (same platform or category, excluding current)
  const related = allWalkthroughs
    .filter(
      (w) =>
        w.slug !== slug &&
        (w.category === walkthrough.category || w.platform === walkthrough.platform)
    )
    .slice(0, 3);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: walkthrough.title,
    description: walkthrough.summary,
    url: `${SITE_URL}/writeups/${slug}`,
    author: {
      "@type": "Person",
      name: AUTHOR_NAME,
      url: SITE_URL,
    },
    about: `${walkthrough.platform} — ${walkthrough.category}`,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Write-ups", item: `${SITE_URL}/writeups` },
      {
        "@type": "ListItem",
        position: 3,
        name: walkthrough.title,
        item: `${SITE_URL}/writeups/${slug}`,
      },
    ],
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 space-y-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <CopyCodeManager />

      {/* Top Compact Navigation */}
      <div className="flex items-center justify-between gap-4 font-mono text-xs border-b border-[#262626] pb-4">
        <Link
          href="/writeups"
          className="group inline-flex items-center gap-2 text-[#888888] hover:text-[#34D399] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
          <span>Back to write-ups</span>
        </Link>

        <div className="flex items-center gap-4">
          <Link
            href={`/evidence?search=${encodeURIComponent(walkthrough.slug)}`}
            className="inline-flex items-center gap-1.5 text-[#888888] hover:text-[#34D399] transition-colors"
          >
            <Shield className="h-3.5 w-3.5 text-[#34D399]" />
            <span>Evidence Vault</span>
          </Link>

          <a
            href={walkthrough.githubFileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[#888888] hover:text-[#F5F5F5] transition-colors"
          >
            <GithubIcon className="h-3.5 w-3.5" />
            <span>View on GitHub</span>
            <ArrowUpRight className="h-3 w-3 text-[#34D399]" />
          </a>
        </div>
      </div>

      {/* Full-width Article Header (Unboxed, clean editorial style) */}
      <header className="space-y-4">
        {/* Category & Platform Badges */}
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          <span className="px-2.5 py-1 rounded border border-[#34D399]/30 bg-[#34D399]/10 text-[#34D399] font-medium">
            {walkthrough.platform}
          </span>
          <span className="px-2.5 py-1 rounded border border-[#262626] bg-[#121212] text-[#A3A3A3]">
            {walkthrough.category}
          </span>
          {walkthrough.difficulty !== "Not specified" && (
            <span
              className={`px-2.5 py-1 rounded border ${
                walkthrough.difficulty === "Easy"
                  ? "border-emerald-500/30 text-emerald-400 bg-emerald-950/20"
                  : walkthrough.difficulty === "Medium"
                  ? "border-amber-500/30 text-amber-400 bg-amber-950/20"
                  : "border-rose-500/30 text-rose-400 bg-rose-950/20"
              }`}
            >
              {walkthrough.difficulty}
            </span>
          )}
        </div>

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F5F5F5] leading-[1.15]">
          {walkthrough.title}
        </h1>

        {/* Description / Summary */}
        {walkthrough.summary && (
          <p className="text-base sm:text-lg text-[#A3A3A3] font-normal leading-relaxed max-w-3xl pt-1">
            {walkthrough.summary}
          </p>
        )}

        {/* Metadata Details Row (Minimal, elegant, non-dashboard) */}
        <div className="flex flex-wrap items-center gap-y-2 gap-x-4 pt-4 border-t border-[#262626] font-mono text-xs text-[#888888]">
          <span className="flex items-center gap-1.5">
            <span className="text-[#555555]">Author:</span>
            <span className="text-[#D4D4D4]">Amar P.</span>
          </span>
          <span>•</span>
          <span className="flex items-center gap-1.5">
            <Calendar className="h-3 w-3 text-[#737373]" />
            <span className="text-[#D4D4D4]">{walkthrough.date}</span>
          </span>
          <span>•</span>
          <span className="flex items-center gap-1.5">
            <Terminal className="h-3 w-3 text-[#737373]" />
            <span className="text-[#D4D4D4]">OS: {walkthrough.targetOS}</span>
          </span>
          {walkthrough.targetIP && (
            <>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <span className="text-[#555555]">Host:</span>
                <span className="text-[#D4D4D4]">{walkthrough.targetIP}</span>
              </span>
            </>
          )}
          <span>•</span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="h-3 w-3 text-[#34D399]" />
            <span className="text-[#34D399] font-medium">{walkthrough.flagsCaptured}</span>
          </span>
          {walkthrough.cvss && (
            <>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <Shield className="h-3 w-3 text-[#34D399]" />
                <span className="text-[#D4D4D4]">
                  CVSS {walkthrough.cvss.score} ({walkthrough.cvss.severity})
                </span>
              </span>
            </>
          )}
        </div>
      </header>

      {/* Main Layout: Article Content + Sticky Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start border-t border-[#262626] pt-10">
        {/* Main Article Body (Unboxed, pure editorial reading experience) */}
        <div className="lg:col-span-8 xl:col-span-9 max-w-3xl space-y-10">
          <div
            className="markdown-content"
            dangerouslySetInnerHTML={{ __html: htmlContent }}
          />

          {/* Author & Verification Card at the bottom of the article */}
          <div className="rounded-lg border border-[#262626] bg-[#121212] p-6 space-y-3 font-mono text-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#262626] pb-3">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-[#34D399]" />
                <span className="text-[#F5F5F5] font-semibold text-sm">
                  Documented by Amar P.
                </span>
              </div>
              <a
                href={walkthrough.githubFileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-[#34D399] hover:underline"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                <span>View raw Markdown on GitHub</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
            <p className="text-xs text-[#A3A3A3] font-sans leading-relaxed">
              Penetration Tester & Security Researcher. This technical report was verified in an authorized lab environment and synchronized directly from the official {walkthrough.platform} repository.
            </p>
          </div>
        </div>

        {/* Sticky Table of Contents Sidebar */}
        <div className="lg:col-span-4 xl:col-span-3">
          <TableOfContents headings={walkthrough.headings} />
        </div>
      </div>

      {/* Related Walkthroughs */}
      {related.length > 0 && (
        <section className="space-y-5 border-t border-[#262626] pt-12">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold tracking-tight text-[#F5F5F5]">
              Related Walkthroughs
            </h2>
            <Link
              href="/writeups"
              className="text-xs font-mono text-[#888888] hover:text-[#34D399] transition-colors"
            >
              Browse all write-ups →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/writeups/${item.slug}`}
                className="group rounded-lg border border-[#262626] bg-[#121212] p-5 space-y-3 hover:border-[#34D399]/40 transition-colors"
              >
                <div className="flex items-center justify-between font-mono text-[10px] text-[#888888]">
                  <span className="text-[#34D399]">{item.platform}</span>
                  <span>{item.difficulty}</span>
                </div>
                <h3 className="text-sm font-semibold text-[#F5F5F5] group-hover:text-[#34D399] transition-colors line-clamp-2 leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-[#A3A3A3] font-sans line-clamp-2 leading-relaxed">
                  {item.summary}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Bottom Back Button */}
      <div className="pt-6 border-t border-[#262626]">
        <Link
          href="/writeups"
          className="group inline-flex items-center gap-2 font-mono text-xs text-[#888888] hover:text-[#34D399] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
          <span>Back to walkthrough library</span>
        </Link>
      </div>
    </div>
  );
}
