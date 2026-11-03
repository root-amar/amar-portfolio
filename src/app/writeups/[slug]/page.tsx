import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { writeups } from "@/data/writeups";
import { ArrowLeft, Terminal } from "lucide-react";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return writeups.map((w) => ({
    slug: w.slug,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const writeup = writeups.find((w) => w.slug === slug);
  if (!writeup) return { title: "Walkthrough Not Found" };

  return {
    title: `${writeup.title} — Amar P.`,
    description: writeup.summary,
  };
}

export default async function WriteupDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const writeup = writeups.find((w) => w.slug === slug);

  if (!writeup) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-4xl px-4 sm:px-6 py-12 space-y-12">
      {/* Back button */}
      <Link
        href="/writeups"
        className="inline-flex items-center gap-1.5 font-mono text-xs text-[#A3A3A3] hover:text-[#34D399] transition-colors"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to all write-ups</span>
      </Link>

      {/* Article Header */}
      <header className="space-y-4 border-b border-[#303030] pb-8">
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          <span className="text-[#34D399] font-medium">{writeup.platform}</span>
          <span className="text-[#303030]">/</span>
          <span className="text-[#A3A3A3]">{writeup.category}</span>
          <span className="text-[#303030]">/</span>
          <span
            className={`px-2 py-0.5 rounded text-[10px] border ${
              writeup.difficulty === "Easy"
                ? "border-emerald-500/30 text-emerald-400"
                : writeup.difficulty === "Medium"
                ? "border-amber-500/30 text-amber-400"
                : "border-rose-500/30 text-rose-400"
            }`}
          >
            {writeup.difficulty}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F5F5]">
          {writeup.title}
        </h1>
        <p className="text-sm font-mono text-[#A3A3A3]">
          {writeup.subtitle}
        </p>

        {/* Scope and Meta Scorecard */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 font-mono text-xs border-t border-[#303030]">
          <div className="rounded bg-[#171717] p-3 border border-[#303030]">
            <span className="text-[10px] text-[#A3A3A3] block uppercase">Target OS</span>
            <span className="text-[#F5F5F5] font-semibold">{writeup.targetOS}</span>
          </div>
          <div className="rounded bg-[#171717] p-3 border border-[#303030]">
            <span className="text-[10px] text-[#A3A3A3] block uppercase">Target IP</span>
            <span className="text-[#F5F5F5] font-semibold">{writeup.targetIP || "Lab Dynamic"}</span>
          </div>
          <div className="rounded bg-[#171717] p-3 border border-[#303030]">
            <span className="text-[10px] text-[#A3A3A3] block uppercase">Flags Captured</span>
            <span className="text-[#34D399] font-semibold">{writeup.flagsCaptured}</span>
          </div>
          <div className="rounded bg-[#171717] p-3 border border-[#303030]">
            <span className="text-[10px] text-[#A3A3A3] block uppercase">Assessment Date</span>
            <span className="text-[#F5F5F5] font-semibold">{writeup.date}</span>
          </div>
        </div>
      </header>

      {/* Executive Summary */}
      <section className="space-y-3 rounded-lg border border-[#303030] bg-[#171717] p-6">
        <h2 className="text-xs font-mono uppercase tracking-wider text-[#34D399]">
          Executive Summary & Scope
        </h2>
        <p className="text-sm text-[#A3A3A3] font-sans leading-relaxed">
          {writeup.summary}
        </p>
      </section>

      {/* MITRE ATT&CK & CVSS v3.1 Standards Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* CVSS v3.1 Card */}
        <div className="rounded-lg border border-[#303030] bg-[#171717] p-6 space-y-3 font-mono">
          <div className="flex items-center justify-between">
            <span className="text-xs uppercase text-[#34D399] tracking-wider">
              CVSS v3.1 Base Score
            </span>
            <span
              className={`px-2 py-0.5 rounded text-[10px] border ${
                writeup.cvss.severity === "Critical"
                  ? "border-rose-500/40 text-rose-400 bg-rose-950/20"
                  : writeup.cvss.severity === "High"
                  ? "border-orange-500/40 text-orange-400 bg-orange-950/20"
                  : "border-amber-500/40 text-amber-400 bg-amber-950/20"
              }`}
            >
              {writeup.cvss.severity}
            </span>
          </div>
          <div className="text-3xl font-bold text-[#F5F5F5]">
            {writeup.cvss.score} / 10.0
          </div>
          <div className="text-[11px] text-[#A3A3A3] break-all bg-[#090909] p-2.5 rounded border border-[#303030]">
            {writeup.cvss.vector}
          </div>
        </div>

        {/* MITRE ATT&CK Mapping Card */}
        <div className="rounded-lg border border-[#303030] bg-[#171717] p-6 space-y-3 font-mono">
          <span className="text-xs uppercase text-[#34D399] tracking-wider block">
            MITRE ATT&CK® Alignment
          </span>
          <div className="space-y-2">
            {writeup.mitreAttack.map((m, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between text-xs border-b border-[#303030] pb-1.5 last:border-0"
              >
                <span className="text-[#A3A3A3]">{m.tactic}</span>
                <span className="text-[#34D399] font-medium">{m.techniqueId}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Technical Sections */}
      <div className="space-y-12">
        {writeup.sections.map((sec, idx) => (
          <section key={idx} className="space-y-6">
            <h2 className="text-xl sm:text-2xl font-bold text-[#F5F5F5] border-b border-[#303030] pb-2 font-sans">
              {sec.title}
            </h2>

            <p className="text-sm text-[#A3A3A3] font-sans leading-relaxed">
              {sec.content}
            </p>

            {/* Code / Command blocks */}
            {sec.codeBlocks &&
              sec.codeBlocks.map((cb, cIdx) => (
                <div
                  key={cIdx}
                  className="rounded-lg border border-[#303030] bg-[#171717] overflow-hidden"
                >
                  <div className="flex items-center justify-between px-4 py-2 bg-[#202020] border-b border-[#303030] text-[11px] font-mono text-[#A3A3A3]">
                    <div className="flex items-center gap-2">
                      <Terminal className="h-3 w-3 text-[#34D399]" />
                      <span>{cb.caption || "Terminal Command & Output"}</span>
                    </div>
                    <span>{cb.language}</span>
                  </div>
                  <pre className="p-4 text-xs font-mono text-[#F5F5F5] overflow-x-auto whitespace-pre-wrap leading-relaxed">
                    <code>{cb.code}</code>
                  </pre>
                </div>
              ))}

            {/* Real Screenshot Evidence */}
            {sec.images &&
              sec.images.map((img, iIdx) => (
                <figure
                  key={iIdx}
                  className="space-y-2 rounded-lg border border-[#303030] bg-[#171717] p-3"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded border border-[#303030] bg-[#090909]" style={{ position: "relative" }}>
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 896px"
                      className="object-contain"
                    />
                  </div>
                  <figcaption className="text-center font-mono text-[11px] text-[#A3A3A3] pt-1">
                    Fig {idx + 1}.{iIdx + 1}: {img.caption}
                  </figcaption>
                </figure>
              ))}
          </section>
        ))}
      </div>

      {/* Defensive Remediation & Hardening */}
      <section className="space-y-6 rounded-lg border border-[#303030] bg-[#171717] p-6 sm:p-8">
        <div className="space-y-1">
          <span className="text-xs font-mono uppercase text-[#34D399] tracking-wider">
            Defensive Architecture
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-[#F5F5F5]">
            Remediation & Hardening Guidance
          </h2>
        </div>

        <p className="text-sm text-[#A3A3A3] font-sans leading-relaxed">
          {writeup.remediation.explanation}
        </p>

        {/* Side-by-side or stacked vulnerable vs remediated code */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
          <div className="rounded border border-rose-500/30 bg-[#090909] p-4 space-y-2">
            <span className="text-rose-400 text-[11px] font-semibold uppercase block">
              Vulnerable Configuration / Code
            </span>
            <pre className="text-xs text-[#A3A3A3] overflow-x-auto whitespace-pre-wrap">
              <code>{writeup.remediation.vulnerableCodeOrConfig}</code>
            </pre>
          </div>

          <div className="rounded border border-emerald-500/30 bg-[#090909] p-4 space-y-2">
            <span className="text-emerald-400 text-[11px] font-semibold uppercase block">
              Remediated Hardening
            </span>
            <pre className="text-xs text-[#34D399] overflow-x-auto whitespace-pre-wrap">
              <code>{writeup.remediation.remediatedCodeOrConfig}</code>
            </pre>
          </div>
        </div>
      </section>

      {/* Bottom navigation */}
      <div className="flex items-center justify-between pt-6 border-t border-[#303030] font-mono text-xs">
        <Link
          href="/writeups"
          className="text-[#A3A3A3] hover:text-[#34D399] transition-colors"
        >
          ← All Write-ups
        </Link>
        <Link
          href="/labs"
          className="text-[#34D399] hover:underline"
        >
          Explore Lab Tracker →
        </Link>
      </div>
    </article>
  );
}
