"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, ShieldCheck, Layers, Terminal } from "lucide-react";

const SCREENSHOTS = [
  {
    id: "network-map",
    label: "Network Map",
    src: "/images/projects/attack-path-visualizer/network-map.png",
    caption:
      "Interactive React Flow topology explorer with host/service filtering, anti-overlap layout, and node inspection.",
  },
  {
    id: "overview",
    label: "Overview",
    src: "/images/projects/attack-path-visualizer/overview.png",
    caption:
      "Scan overview displaying discovered hosts, open ports, OS distribution, and assessment coverage metrics.",
  },
  {
    id: "attack-paths",
    label: "Attack Paths",
    src: "/images/projects/attack-path-visualizer/attack-paths.png",
    caption:
      "Evidence-based attack-surface analysis separating observed Nmap facts from analytical relevance and limitations.",
  },
  {
    id: "findings-report",
    label: "Findings & Report",
    src: "/images/projects/attack-path-visualizer/findings-report.png",
    caption:
      "Security findings management with traceable evidence references, remediation guidance, and print-ready reporting.",
  },
];

const CAPABILITIES = [
  "Nmap XML import and parsing",
  "Interactive network topology visualization",
  "Host and service discovery",
  "Attack surface analysis",
  "Evidence-based findings management",
  "Remediation tracking",
  "JSON backup and report exports",
];

const TECH_STACK = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "React Flow",
  "Vitest",
  "fast-xml-parser",
];

export default function AttackPathVisualizerPage() {
  const [activeShot, setActiveShot] = useState(SCREENSHOTS[0]);

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-12 sm:py-16 space-y-12">
      {/* Back Link */}
      <div>
        <Link
          href="/#projects"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-[#A3A3A3] hover:text-[#34D399] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Featured Projects</span>
        </Link>
      </div>

      {/* Header with Project Logo */}
      <header className="border-b border-[#262626] pb-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-4">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <span className="text-[#34D399] uppercase tracking-wider font-semibold">
              Built by 0XAMAR
            </span>
            <span className="text-[#525252]">/</span>
            <span className="text-[#A3A3A3]">Standalone Cybersecurity Engineering Tool</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#F5F5F5]">
            Attack Path Visualizer
          </h1>

          <p className="text-sm sm:text-base text-[#A3A3A3] font-sans leading-relaxed">
            A client-side network discovery and attack surface analysis application that transforms Nmap XML scan results into interactive network visualizations and evidence-based security assessments.
          </p>

          {/* External Links */}
          <div className="flex flex-wrap items-center gap-3 pt-2 font-mono text-xs">
            <a
              href="https://attack-path-visualizer-steel.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#34D399] text-[#090909] px-4 py-2 font-semibold hover:bg-emerald-400 transition-colors"
            >
              <span>Open Live Demo</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <a
              href="https://github.com/root-amar/attack-path-visualizer"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#262626] bg-[#121212] text-[#F5F5F5] px-4 py-2 hover:border-[#34D399]/50 hover:text-[#34D399] transition-colors"
            >
              <span>GitHub Repository</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-xl border border-[#262626] bg-[#0c0c0c] overflow-hidden">
            <div className="relative aspect-[16/10] w-full flex items-center justify-center">
              <Image
                src="/image/logo.png"
                alt="Attack Path Visualizer by 0XAMAR logo"
                fill
                sizes="(max-width: 768px) 100vw, 420px"
                className="object-contain"
                priority
              />
            </div>
          </div>
        </div>
      </header>

      {/* Genuine Screenshot Preview Gallery */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="font-mono text-xs uppercase tracking-wider text-[#A3A3A3] font-semibold">
            Application Preview (Genuine Screenshots)
          </h2>

          <div className="flex flex-wrap gap-1.5 font-mono text-xs">
            {SCREENSHOTS.map((shot) => {
              const isSelected = activeShot.id === shot.id;
              return (
                <button
                  key={shot.id}
                  type="button"
                  onClick={() => setActiveShot(shot)}
                  className={`rounded px-2.5 py-1 border transition-colors ${
                    isSelected
                      ? "border-[#34D399] bg-[#34D399]/10 text-[#34D399] font-semibold"
                      : "border-[#262626] bg-[#121212] text-[#A3A3A3] hover:text-[#F5F5F5]"
                  }`}
                >
                  {shot.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-xl border border-[#262626] bg-[#0c0c0c] overflow-hidden">
          <div className="relative aspect-[16/10] w-full">
            <Image
              src={activeShot.src}
              alt={`Attack Path Visualizer — ${activeShot.label}`}
              fill
              sizes="(max-width: 768px) 100vw, 960px"
              className="object-contain"
              priority
            />
          </div>
          <div className="border-t border-[#262626] bg-[#121212] px-4 py-3 text-xs font-sans text-[#A3A3A3]">
            {activeShot.caption}
          </div>
        </div>
      </section>

      {/* Key Capabilities & Technology Stack */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-7 rounded-xl border border-[#262626] bg-[#121212]/60 p-6 space-y-4">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#34D399] font-semibold">
            <Layers className="h-4 w-4" />
            <span>Key Capabilities</span>
          </div>

          <ul className="space-y-2.5 text-sm text-[#A3A3A3] font-sans">
            {CAPABILITIES.map((cap) => (
              <li key={cap} className="flex items-start gap-2.5">
                <span className="font-mono text-[#34D399] text-xs mt-0.5">→</span>
                <span>{cap}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-5 space-y-6">
          <div className="rounded-xl border border-[#262626] bg-[#121212]/60 p-6 space-y-4">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#F5F5F5] font-semibold">
              <Terminal className="h-4 w-4 text-[#34D399]" />
              <span>Technology Stack</span>
            </div>

            <div className="flex flex-wrap gap-2">
              {TECH_STACK.map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-[#262626] bg-[#090909] px-2.5 py-1 font-mono text-xs text-[#F5F5F5]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-[#262626] bg-[#121212]/60 p-6 space-y-3">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#34D399] font-semibold">
              <ShieldCheck className="h-4 w-4" />
              <span>Architecture &amp; Privacy</span>
            </div>
            <p className="text-xs text-[#A3A3A3] font-sans leading-relaxed">
              Runs 100% locally in the browser with no active scanning, exploitation, or external transmission of scan reports. Observed Nmap XML evidence is strictly separated from analyst notes and severity justifications.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
