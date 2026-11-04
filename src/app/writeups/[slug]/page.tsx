import fs from "fs";
import path from "path";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Layers,
  Shield,
  Terminal,
} from "lucide-react";
import walkthroughsData from "@/data/walkthroughs-index.json";
import { WalkthroughItem } from "@/types";
import { renderMarkdown } from "@/lib/markdown";
import { TableOfContents } from "@/components/writeups/TableOfContents";
import { CopyCodeManager } from "@/components/writeups/CopyCodeManager";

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

  return {
    title: `${walkthrough.title} — Amar P.`,
    description: walkthrough.summary,
  };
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

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 space-y-10">
      <CopyCodeManager />

      {/* Top Navigation */}
      <div className="flex items-center justify-between gap-4 font-mono text-xs border-b border-[#303030] pb-4">
        <Link
          href="/writeups"
          className="inline-flex items-center gap-1.5 text-[#A3A3A3] hover:text-[#34D399] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to walkthrough library</span>
        </Link>

        <a
          href={walkthrough.githubFileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-[#A3A3A3] hover:text-[#F5F5F5] transition-colors"
        >
          <GithubIcon className="h-3.5 w-3.5" />
          <span>View source on GitHub</span>
          <ExternalLink className="h-3 w-3 text-[#34D399]" />
        </a>
      </div>

      {/* Article Header Card */}
      <header className="rounded-lg border border-[#303030] bg-[#171717] p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          <span className="text-[#34D399] font-medium">{walkthrough.platform}</span>
          <span className="text-[#404040]">/</span>
          <span className="text-[#A3A3A3]">{walkthrough.category}</span>
          <span className="text-[#404040]">/</span>
          <span
            className={`px-2 py-0.5 rounded text-[10px] border ${
              walkthrough.difficulty === "Easy"
                ? "border-emerald-500/30 text-emerald-400 bg-emerald-950/20"
                : walkthrough.difficulty === "Medium"
                ? "border-amber-500/30 text-amber-400 bg-amber-950/20"
                : walkthrough.difficulty === "Hard"
                ? "border-rose-500/30 text-rose-400 bg-rose-950/20"
                : "border-[#404040] text-[#A3A3A3] bg-[#202020]"
            }`}
          >
            {walkthrough.difficulty}
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#F5F5F5]">
          {walkthrough.title}
        </h1>

        {walkthrough.summary && (
          <p className="text-sm text-[#A3A3A3] font-sans leading-relaxed border-l-2 border-[#34D399] pl-4 py-1 bg-[#121212] rounded-r">
            {walkthrough.summary}
          </p>
        )}

        {/* Metadata Scorecard Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 font-mono text-xs border-t border-[#262626]">
          <div className="rounded bg-[#090909] p-3 border border-[#303030]">
            <span className="text-[10px] text-[#888888] block uppercase tracking-wider">
              Target OS
            </span>
            <span className="text-[#F5F5F5] font-semibold mt-1 flex items-center gap-1">
              <Terminal className="h-3 w-3 text-[#34D399]" />
              {walkthrough.targetOS}
            </span>
          </div>

          <div className="rounded bg-[#090909] p-3 border border-[#303030]">
            <span className="text-[10px] text-[#888888] block uppercase tracking-wider">
              Target Host
            </span>
            <span className="text-[#F5F5F5] font-semibold mt-1 truncate block">
              {walkthrough.targetIP || "Lab Dynamic"}
            </span>
          </div>

          <div className="rounded bg-[#090909] p-3 border border-[#303030]">
            <span className="text-[10px] text-[#888888] block uppercase tracking-wider">
              Flags / Status
            </span>
            <span className="text-[#34D399] font-semibold mt-1 flex items-center gap-1">
              <CheckCircle2 className="h-3 w-3" />
              {walkthrough.flagsCaptured}
            </span>
          </div>

          <div className="rounded bg-[#090909] p-3 border border-[#303030]">
            <span className="text-[10px] text-[#888888] block uppercase tracking-wider">
              Date Completed
            </span>
            <span className="text-[#F5F5F5] font-semibold mt-1 flex items-center gap-1">
              <Calendar className="h-3 w-3 text-[#A3A3A3]" />
              {walkthrough.date}
            </span>
          </div>
        </div>
      </header>

      {/* CVSS & MITRE ATT&CK standards overview if present */}
      {(walkthrough.cvss || walkthrough.mitreAttack.length > 0) && (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {walkthrough.cvss && (
            <div className="rounded-lg border border-[#303030] bg-[#171717] p-5 space-y-3 font-mono">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase text-[#34D399] tracking-wider flex items-center gap-1.5">
                  <Shield className="h-3.5 w-3.5" />
                  CVSS v3.1 Base Score
                </span>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] border ${
                    walkthrough.cvss.severity === "Critical"
                      ? "border-rose-500/40 text-rose-400 bg-rose-950/20"
                      : walkthrough.cvss.severity === "High"
                      ? "border-orange-500/40 text-orange-400 bg-orange-950/20"
                      : "border-amber-500/40 text-amber-400 bg-amber-950/20"
                  }`}
                >
                  {walkthrough.cvss.severity}
                </span>
              </div>
              <div className="text-2xl font-bold text-[#F5F5F5]">
                {walkthrough.cvss.score} / 10.0
              </div>
              <div className="text-[11px] text-[#A3A3A3] break-all bg-[#090909] p-2.5 rounded border border-[#303030]">
                {walkthrough.cvss.vector}
              </div>
            </div>
          )}

          {walkthrough.mitreAttack.length > 0 && (
            <div className="rounded-lg border border-[#303030] bg-[#171717] p-5 space-y-3 font-mono">
              <div className="flex items-center justify-between pb-1 border-b border-[#262626]">
                <span className="text-xs uppercase text-[#34D399] tracking-wider flex items-center gap-1.5">
                  <Layers className="h-3.5 w-3.5" />
                  MITRE ATT&amp;CK® Alignment
                </span>
                <span className="text-[10px] text-[#888888]">
                  {walkthrough.mitreAttack.length} Techniques
                </span>
              </div>
              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {walkthrough.mitreAttack.map((m, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between text-xs border-b border-[#262626] pb-1.5 last:border-0"
                  >
                    <span className="text-[#A3A3A3] truncate mr-2">{m.tactic}: {m.techniqueName}</span>
                    <span className="text-[#34D399] font-medium shrink-0">
                      {m.techniqueId}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Main Layout: Article Body + Table of Contents Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Rendered Markdown Body */}
        <div className="lg:col-span-8 xl:col-span-9 space-y-8">
          <div
            className="markdown-content rounded-lg border border-[#303030] bg-[#171717] p-6 sm:p-8"
            dangerouslySetInnerHTML={{ __html: htmlContent }}
          />

          {/* GitHub Source Attribution Box */}
          <div className="rounded-lg border border-[#303030] bg-[#141414] p-5 font-mono text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[#F5F5F5] font-semibold block">
                Source Repository Verification
              </span>
              <p className="text-[#A3A3A3] text-[11px] font-sans">
                This walkthrough was authored by Amar P. and imported directly from the official {walkthrough.platform} repository.
              </p>
            </div>
            <a
              href={walkthrough.githubFileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#202020] border border-[#303030] text-[#34D399] hover:bg-[#282828] transition-colors shrink-0"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              <span>View Raw Markdown on GitHub</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>

        {/* Sticky Table of Contents Sidebar */}
        <div className="lg:col-span-4 xl:col-span-3">
          <TableOfContents headings={walkthrough.headings} />
        </div>
      </div>

      {/* Related Walkthroughs */}
      {related.length > 0 && (
        <section className="space-y-4 border-t border-[#303030] pt-10">
          <h2 className="text-xl font-bold text-[#F5F5F5]">
            Related Walkthroughs
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/writeups/${item.slug}`}
                className="group rounded-lg border border-[#303030] bg-[#171717] p-4 space-y-2.5 hover:border-[#34D399]/40 transition-colors"
              >
                <div className="flex items-center justify-between font-mono text-[10px] text-[#A3A3A3]">
                  <span className="text-[#34D399]">{item.platform}</span>
                  <span>{item.difficulty}</span>
                </div>
                <h3 className="text-sm font-semibold text-[#F5F5F5] group-hover:text-[#34D399] transition-colors line-clamp-2">
                  {item.title}
                </h3>
                <p className="text-xs text-[#A3A3A3] font-sans line-clamp-2">
                  {item.summary}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Bottom Back Button */}
      <div className="pt-4 border-t border-[#303030]">
        <Link
          href="/writeups"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-[#34D399] hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to walkthrough library</span>
        </Link>
      </div>
    </div>
  );
}
