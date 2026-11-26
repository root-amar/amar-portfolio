import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import {
  ArrowLeft,
  Calendar,
  ExternalLink,
  Folder,
  ArrowRight,
  Maximize2,
} from "lucide-react";
import { allEvidence, getEvidenceById, getEvidenceByLab } from "@/data/evidence";
import { CopyCodeManager } from "@/components/writeups/CopyCodeManager";
import { EvidenceType } from "@/types";

interface PageProps {
  params: Promise<{ id: string }>;
}

export const dynamicParams = true;

export async function generateStaticParams() {
  return allEvidence.map((e) => ({
    id: e.id,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const item = getEvidenceById(id);

  if (!item) {
    return { title: "Evidence Artifact Not Found — Amar P." };
  }

  return {
    title: `${item.title} — Evidence Vault — Amar P.`,
    description: item.description,
  };
}

export default async function EvidenceDetailPage({ params }: PageProps) {
  const { id } = await params;
  const item = getEvidenceById(id);

  if (!item) {
    notFound();
  }

  const sameLabEvidence = getEvidenceByLab(item.labSlug).filter((e) => e.id !== item.id);

  const getTypeBadgeStyle = (type: EvidenceType) => {
    switch (type) {
      case "Nmap Scan":
        return "border-emerald-500/30 text-emerald-400 bg-emerald-950/20";
      case "Enumeration":
        return "border-sky-500/30 text-sky-400 bg-sky-950/20";
      case "Terminal Output":
        return "border-amber-500/30 text-amber-400 bg-amber-950/20";
      case "Configuration":
        return "border-purple-500/30 text-purple-400 bg-purple-950/20";
      case "PCAP":
        return "border-rose-500/30 text-rose-400 bg-rose-950/20";
      default:
        return "border-[#262626] text-[#A3A3A3] bg-[#121212]";
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-12 space-y-12">
      <CopyCodeManager />

      {/* Breadcrumb Navigation */}
      <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#A3A3A3]">
        <Link
          href="/evidence"
          className="inline-flex items-center gap-1.5 text-[#A3A3A3] hover:text-[#34D399] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Evidence Vault</span>
        </Link>
        <span>/</span>
        <span className="text-[#737373]">{item.platform}</span>
        <span>/</span>
        <span className="text-[#737373]">{item.relatedLab}</span>
        <span>/</span>
        <span className="text-[#F5F5F5] font-semibold">{item.id}</span>
      </div>

      {/* Header Info */}
      <header className="space-y-4 border-b border-[#262626] pb-6">
        <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
          <span className={`px-2 py-0.5 rounded text-[11px] font-medium border ${getTypeBadgeStyle(item.evidenceType)}`}>
            {item.evidenceType}
          </span>
          <span className="text-[#34D399] font-medium">{item.platform}</span>
          {item.date && (
            <>
              <span className="text-[#525252]">·</span>
              <div className="flex items-center gap-1 text-[#A3A3A3]">
                <Calendar className="h-3 w-3" />
                <time>{item.date}</time>
              </div>
            </>
          )}
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F5F5F5] font-sans">
          {item.title}
        </h1>

        <p className="text-sm text-[#A3A3A3] leading-relaxed font-sans max-w-3xl">
          {item.description}
        </p>
      </header>

      {/* Main Artifact Display Area */}
      <div className="space-y-4">
        {item.isTextArtifact ? (
          /* Text Artifact / Raw Terminal Viewer */
          <div className="rounded-xl border border-[#262626] bg-[#0c0c0c] overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2 border-b border-[#262626] bg-[#121212] text-xs font-mono text-[#A3A3A3]">
              <span className="text-[#34D399] font-medium uppercase tracking-wider">
                RAW TERMINAL LOG — {item.filePath.split("/").pop()}
              </span>
              <button
                type="button"
                className="copy-code-btn inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-mono text-[#A3A3A3] hover:text-[#F5F5F5] hover:bg-[#1f1f1f] border border-[#262626] transition-colors"
                data-code={encodeURIComponent(item.rawContent || "")}
              >
                Copy Output
              </button>
            </div>
            <pre className="p-4 overflow-x-auto text-xs font-mono text-[#F5F5F5] leading-relaxed max-h-[500px]">
              <code>{item.rawContent}</code>
            </pre>
          </div>
        ) : (
          /* High-Resolution Screenshot Viewer */
          <div className="space-y-3">
            <div className="relative aspect-[16/10] w-full max-h-[650px] rounded-xl border border-[#262626] bg-[#090909] overflow-hidden flex items-center justify-center p-2">
              <Image
                src={item.filePath}
                alt={item.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 1000px"
                className="object-contain"
              />
            </div>

            {/* Quick Actions Bar */}
            <div className="flex items-center justify-between text-xs font-mono text-[#A3A3A3] px-1">
              <span className="truncate max-w-md text-[#737373]">
                Source File: {item.filePath}
              </span>
              <a
                href={item.filePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#34D399] hover:underline"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                <span>Open Full Resolution</span>
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Metadata & Technical Context Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-[#262626] pt-8">
        {/* Engagement Details */}
        <div className="rounded-xl border border-[#262626] bg-[#121212]/50 p-6 space-y-4">
          <span className="text-xs font-mono uppercase tracking-wider text-[#34D399] font-semibold block">
            Artifact Provenance
          </span>
          <dl className="divide-y divide-[#1f1f1f] text-xs font-mono">
            <div className="py-2.5 flex justify-between">
              <dt className="text-[#737373]">Artifact ID</dt>
              <dd className="text-[#F5F5F5] font-semibold">{item.id}</dd>
            </div>
            <div className="py-2.5 flex justify-between">
              <dt className="text-[#737373]">Target Lab</dt>
              <dd className="text-[#F5F5F5] text-right">{item.relatedLab}</dd>
            </div>
            <div className="py-2.5 flex justify-between">
              <dt className="text-[#737373]">Platform</dt>
              <dd className="text-[#34D399]">{item.platform}</dd>
            </div>
            <div className="py-2.5 flex justify-between">
              <dt className="text-[#737373]">Evidence Type</dt>
              <dd className="text-[#F5F5F5]">{item.evidenceType}</dd>
            </div>
            {item.date && (
              <div className="py-2.5 flex justify-between">
                <dt className="text-[#737373]">Execution Date</dt>
                <dd className="text-[#A3A3A3]">{item.date}</dd>
              </div>
            )}
          </dl>
        </div>

        {/* Association & Tags */}
        <div className="rounded-xl border border-[#262626] bg-[#121212]/50 p-6 space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <span className="text-xs font-mono uppercase tracking-wider text-[#A3A3A3] font-semibold block">
              Associated Documentation
            </span>
            {item.relatedWalkthroughUrl && (
              <Link
                href={item.relatedWalkthroughUrl}
                className="group flex items-center justify-between rounded-lg border border-[#262626] bg-[#0c0c0c] p-4 hover:border-[#34D399]/40 transition-colors"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#F5F5F5] group-hover:text-[#34D399] transition-colors">
                    <Folder className="h-3.5 w-3.5 text-[#34D399]" />
                    <span>View Full Lab Walkthrough</span>
                  </div>
                  <p className="text-[11px] text-[#A3A3A3] font-sans">
                    Read complete step-by-step methodology and exploit chain.
                  </p>
                </div>
                <ExternalLink className="h-4 w-4 text-[#737373] group-hover:text-[#34D399] transition-colors" />
              </Link>
            )}

            <div className="space-y-2">
              <span className="text-[11px] font-mono text-[#737373] block">Technical Tags:</span>
              <div className="flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded bg-[#1a1a1a] px-2 py-0.5 text-[10px] font-mono text-[#A3A3A3] border border-[#262626]"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Supplemental Evidence from Same Lab */}
      {sameLabEvidence.length > 0 && (
        <div className="border-t border-[#262626] pt-10 space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs font-mono uppercase tracking-wider text-[#34D399] block">
                Target Lab Inventory
              </span>
              <h3 className="text-lg font-bold text-[#F5F5F5] font-sans">
                Other Artifacts from {item.relatedLab} ({sameLabEvidence.length})
              </h3>
            </div>
            {item.relatedWalkthroughUrl && (
              <Link
                href={item.relatedWalkthroughUrl}
                className="inline-flex items-center gap-1.5 text-xs font-mono text-[#34D399] hover:underline"
              >
                <span>Read Walkthrough</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {sameLabEvidence.slice(0, 6).map((supp) => (
              <Link
                key={supp.id}
                href={`/evidence/${supp.id}`}
                className="group rounded-lg border border-[#262626] bg-[#121212] overflow-hidden hover:border-[#34D399]/40 transition-colors flex flex-col justify-between"
              >
                <div className="relative aspect-video w-full bg-[#090909]">
                  {supp.isTextArtifact ? (
                    <div className="h-full w-full flex items-center justify-center font-mono text-[9px] text-[#34D399]">
                      <span>TXT</span>
                    </div>
                  ) : (
                    <Image
                      src={supp.filePath}
                      alt={supp.title}
                      fill
                      sizes="150px"
                      className="object-contain p-0.5 group-hover:scale-105 transition-transform"
                    />
                  )}
                </div>
                <div className="p-2 text-[10px] font-mono text-[#A3A3A3] group-hover:text-[#F5F5F5] truncate">
                  {supp.title}
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Bottom Back Button */}
      <div className="pt-8 border-t border-[#262626]">
        <Link
          href="/evidence"
          className="inline-flex items-center gap-2 text-xs font-mono text-[#34D399] hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Return to Evidence Vault</span>
        </Link>
      </div>
    </div>
  );
}
