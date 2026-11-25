import { Metadata } from "next";
import Link from "next/link";
import {
  tryhackmeProjectMeta,
  tryhackmeRooms,
  getTryHackMeStats,
} from "@/data/tryhackme";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Shield,
  Layers,
  Terminal,
  CheckCircle2,
  FileText,
  ExternalLink,
} from "lucide-react";

export const metadata: Metadata = {
  title: "TryHackMe — CTF & System Penetration Testing — Amar P.",
  description:
    "Hands-on machine exploitation, vulnerability assessments, and privilege escalation methodologies across TryHackMe security labs by Amar P.",
};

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

export default function TryHackMeProjectPage() {
  const stats = getTryHackMeStats();

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 space-y-16">
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-[#737373]">
        <Link href="/" className="hover:text-[#F5F5F5] transition-colors">
          Home
        </Link>
        <span>/</span>
        <Link href="/#projects" className="hover:text-[#F5F5F5] transition-colors">
          Projects
        </Link>
        <span>/</span>
        <span className="text-[#34D399]">TryHackMe</span>
      </nav>

      {/* Project Header */}
      <header className="space-y-6 border-b border-[#262626] pb-10">
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          <span className="rounded bg-[#121212] px-2.5 py-1 border border-[#262626] text-[#34D399] uppercase tracking-wider font-semibold">
            {tryhackmeProjectMeta.platform}
          </span>
          <span className="text-[#525252]">·</span>
          <span className="text-[#A3A3A3]">{tryhackmeProjectMeta.subtitle}</span>
        </div>

        <div className="space-y-3">
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#F5F5F5]">
            {tryhackmeProjectMeta.title}
          </h1>
          <p className="text-lg sm:text-xl font-mono text-[#A3A3A3] font-medium">
            Active Directory, Network Exploitation &amp; System Privilege Escalation
          </p>
        </div>

        <p className="text-sm sm:text-base text-[#A3A3A3] max-w-3xl font-sans leading-relaxed">
          {tryhackmeProjectMeta.description} Each room walkthrough adheres to professional penetration testing standards with reproducible command sequences, visual proof-of-concept evidence, MITRE ATT&amp;CK® enterprise mappings, and actionable defensive remediations.
        </p>

        {/* Action Bar */}
        <div className="flex flex-wrap items-center gap-4 pt-2 font-mono text-xs">
          <a
            href={tryhackmeProjectMeta.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded bg-[#F5F5F5] text-[#090909] px-4 py-2 font-medium hover:bg-[#34D399] transition-colors"
          >
            <GithubIcon className="h-3.5 w-3.5" />
            <span>GitHub Repository Hub</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <Link
            href="/labs?platform=TryHackMe"
            className="inline-flex items-center gap-2 rounded border border-[#262626] bg-[#121212] text-[#F5F5F5] px-4 py-2 hover:border-[#34D399]/40 hover:text-[#34D399] transition-colors"
          >
            <Layers className="h-3.5 w-3.5" />
            <span>Filter Rooms in Lab Tracker</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* High-level Statistics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
          <div className="rounded-lg border border-[#262626] bg-[#121212] p-4 space-y-1">
            <span className="text-[10px] text-[#737373] uppercase font-mono block">
              Rooms Completed
            </span>
            <span className="text-2xl sm:text-3xl font-bold text-[#F5F5F5] font-mono">
              {stats.completedRooms} / {stats.totalRooms}
            </span>
            <span className="text-xs text-[#34D399] font-mono block">100% Solved</span>
          </div>

          <div className="rounded-lg border border-[#262626] bg-[#121212] p-4 space-y-1">
            <span className="text-[10px] text-[#737373] uppercase font-mono block">
              Flags Captured
            </span>
            <span className="text-2xl sm:text-3xl font-bold text-[#34D399] font-mono">
              {stats.totalFlags} / {stats.totalFlags}
            </span>
            <span className="text-xs text-[#737373] font-mono block">100% Verified</span>
          </div>

          <div className="rounded-lg border border-[#262626] bg-[#121212] p-4 space-y-1">
            <span className="text-[10px] text-[#737373] uppercase font-mono block">
              Walkthroughs
            </span>
            <span className="text-2xl sm:text-3xl font-bold text-[#F5F5F5] font-mono">
              {stats.availableWalkthroughs}
            </span>
            <span className="text-xs text-[#A3A3A3] font-mono block">Full Documentation</span>
          </div>

          <div className="rounded-lg border border-[#262626] bg-[#121212] p-4 space-y-1">
            <span className="text-[10px] text-[#737373] uppercase font-mono block">
              Target Operating Systems
            </span>
            <span className="text-lg sm:text-xl font-bold text-[#F5F5F5] font-mono pt-1 block truncate">
              Win Server &amp; Linux
            </span>
            <span className="text-xs text-[#737373] font-mono block">Multi-Platform</span>
          </div>
        </div>
      </header>

      {/* Completed Rooms Section */}
      <section className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-[#262626] pb-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono text-[#34D399] uppercase tracking-wider">
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>Documented Machines</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F5F5F5]">
              Completed Machine Walkthroughs
            </h2>
          </div>
          <span className="text-xs font-mono text-[#737373]">
            {stats.completedRooms} verified rooms
          </span>
        </div>

        {/* Room Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {tryhackmeRooms.map((room) => (
            <article
              key={room.id}
              className="rounded-xl border border-[#262626] bg-[#121212]/70 p-6 flex flex-col justify-between hover:border-[#34D399]/40 transition-colors space-y-6"
            >
              <div className="space-y-4">
                {/* Meta Badges */}
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                  <span className="rounded bg-[#1c1c1c] border border-[#2e2e2e] px-2 py-0.5 text-[#34D399] font-semibold">
                    {room.platform}
                  </span>
                  <span className="rounded bg-[#171717] border border-[#262626] px-2 py-0.5 text-[#F5F5F5]">
                    {room.difficulty}
                  </span>
                  <span className="rounded bg-[#171717] border border-[#262626] px-2 py-0.5 text-[#A3A3A3]">
                    {room.targetOS}
                  </span>
                  <span className="ml-auto text-[#34D399] font-medium">
                    {room.flagsCaptured}
                  </span>
                </div>

                {/* Title & Subtitle */}
                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-[#F5F5F5] tracking-tight">
                    {room.title}
                  </h3>
                  <p className="text-xs font-mono text-[#737373]">
                    {room.subtitle}
                  </p>
                </div>

                {/* Description */}
                <p className="text-sm text-[#A3A3A3] font-sans leading-relaxed">
                  {room.shortDescription}
                </p>

                {/* Techniques */}
                <div className="space-y-1.5 pt-2">
                  <span className="text-[10px] font-mono text-[#737373] uppercase tracking-wider block">
                    Key Vectors &amp; Techniques
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {room.techniques.map((tech) => (
                      <span
                        key={tech}
                        className="rounded bg-[#0c0c0c] border border-[#222222] px-2 py-0.5 text-[11px] font-mono text-[#A3A3A3]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-[#262626] flex flex-wrap items-center gap-3 font-mono text-xs">
                <Link
                  href={`/writeups/${room.walkthroughSlug}`}
                  className="inline-flex items-center gap-1.5 text-[#34D399] hover:underline font-medium"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>Read Walkthrough</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>

                <a
                  href={room.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#737373] hover:text-[#F5F5F5] transition-colors ml-auto"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>

                <a
                  href={room.roomUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#737373] hover:text-[#34D399] transition-colors"
                >
                  <span>THM Room</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Back to Home Link */}
      <div className="pt-6 border-t border-[#262626] flex items-center justify-between font-mono text-xs">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-[#A3A3A3] hover:text-[#34D399] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to All Featured Projects</span>
        </Link>
        <Link
          href="/writeups"
          className="inline-flex items-center gap-2 text-[#A3A3A3] hover:text-[#34D399] transition-colors"
        >
          <span>View All Write-ups</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
