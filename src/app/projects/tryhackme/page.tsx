import { Metadata } from "next";
import Image from "next/image";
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
    "Comprehensive hands-on penetration testing workspace documenting completed rooms, vulnerability analyses, and privilege escalation methodologies across TryHackMe security labs by Amar P.",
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

const thmTools = [
  "Nmap & NSE",
  "Kerbrute",
  "Impacket (GetNPUsers & secretsdump)",
  "John the Ripper",
  "Evil-WinRM",
  "smbclient & enum4linux",
  "Borg Backup",
  "Gobuster",
  "OpenSSH Client",
  "Hashcat",
];

const thmDomains = [
  {
    title: "Active Directory & Enterprise Identity",
    count: "1 Room (3 Flags)",
    description:
      "Kerberos pre-authentication username harvesting, AS-REP Roasting against unconstrained accounts, SMB backup share forensics, DRSUAPI NTDS.DIT DCSync, and Pass-the-Hash remote access.",
  },
  {
    title: "Linux Host Exploitation & PrivEsc",
    count: "1 Room (2 Flags)",
    description:
      "Web directory discovery, Squid proxy hash cracking, encrypted Borg backup repository forensics, SSH foothold exploitation, and GTFOBins sudo script command injection.",
  },
];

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
            <span>TryHackMe Repository Hub</span>
            <ExternalLink className="h-3 w-3" />
          </a>
          <Link
            href="/labs?platform=TryHackMe"
            className="inline-flex items-center gap-1.5 rounded border border-[#262626] bg-[#121212] px-4 py-2 text-[#F5F5F5] hover:border-[#34D399]/40 hover:text-[#34D399] transition-colors"
          >
            <Shield className="h-3.5 w-3.5" />
            <span>Interactive Lab Filter</span>
          </Link>
          <Link
            href="/#projects"
            className="inline-flex items-center gap-1.5 text-[#737373] hover:text-[#F5F5F5] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Projects</span>
          </Link>
        </div>
      </header>

      {/* 1. Project Overview */}
      <section id="overview" className="space-y-6">
        <div className="space-y-1">
          <span className="text-xs font-mono text-[#34D399] uppercase tracking-wider">
            Offensive Security Context
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F5F5F5]">
            Project Overview
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4 text-sm text-[#A3A3A3] font-sans leading-relaxed">
            <p>
              **TryHackMe** provides practical, hands-on cybersecurity environments that test multi-stage penetration testing capabilities across real-world systems. Rather than simulated quizzes, challenge machines require practical competency in Active Directory domain auditing, Kerberos protocol attacks, network service exploitation, Linux privilege escalation, and credential forensics.
            </p>
            <p>
              This workspace maintains my verified records of completed TryHackMe challenge rooms. Every write-up documents initial reconnaissance, credential harvesting, lateral movement vectors, privilege escalation to domain administrator or root, captured flag proofs, and enterprise defensive hardening blueprints.
            </p>
            <p>
              New rooms are systematically cataloged here as they are solved, providing an authentic, transparent view of technical problem-solving and offensive security skills.
            </p>
          </div>

          {/* Authentic Logo Container */}
          <div className="lg:col-span-5 space-y-2">
            <div className="relative rounded-lg border border-[#262626] bg-[#090909] overflow-hidden p-4 sm:p-6 flex items-center justify-center">
              <div className="relative aspect-[16/10] w-full overflow-hidden flex items-center justify-center">
                <Image
                  src="/image/tryhackme-logo.png"
                  alt="TryHackMe Logo"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 45vw, 460px"
                  className="object-contain"
                  priority
                />
              </div>
            </div>
            <p className="text-[11px] font-mono text-[#737373] text-center">
              TryHackMe — Practical Machine Exploitation
            </p>
          </div>
        </div>
      </section>

      {/* 2. Room Progress Tracker */}
      <section id="progress" className="space-y-6">
        <div className="space-y-1">
          <span className="text-xs font-mono text-[#34D399] uppercase tracking-wider">
            Quantitative Tracking
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F5F5F5]">
            Room Progress
          </h2>
          <p className="text-xs text-[#737373] font-mono">
            Metrics reflect verified completions across TryHackMe machines and captured flags.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">
          <div className="rounded-lg border border-[#262626] bg-[#121212]/60 p-4 space-y-1">
            <span className="text-[10px] text-[#737373] uppercase block">Total Documented</span>
            <span className="text-2xl font-bold text-[#F5F5F5]">{stats.totalRooms}</span>
            <span className="text-[10px] text-[#737373] block">Official Rooms</span>
          </div>

          <div className="rounded-lg border border-[#262626] bg-[#121212]/60 p-4 space-y-1">
            <span className="text-[10px] text-[#737373] uppercase block">Completed</span>
            <span className="text-2xl font-bold text-[#34D399]">{stats.completedRooms}</span>
            <span className="text-[10px] text-[#737373] block">100% Solved</span>
          </div>

          <div className="rounded-lg border border-[#262626] bg-[#121212]/60 p-4 space-y-1">
            <span className="text-[10px] text-[#737373] uppercase block">Flags Captured</span>
            <span className="text-2xl font-bold text-[#34D399]">{stats.totalFlags} / {stats.totalFlags}</span>
            <span className="text-[10px] text-[#737373] block">Flag Proof Validated</span>
          </div>

          <div className="rounded-lg border border-[#262626] bg-[#121212]/60 p-4 space-y-1">
            <span className="text-[10px] text-[#737373] uppercase block">Pass Rate</span>
            <span className="text-2xl font-bold text-[#34D399]">100%</span>
            <span className="text-[10px] text-[#737373] block">Challenge Completion</span>
          </div>
        </div>
      </section>

      {/* 3. Challenge Domains */}
      <section id="domains" className="space-y-6">
        <div className="space-y-1">
          <span className="text-xs font-mono text-[#34D399] uppercase tracking-wider">
            Focus Areas
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F5F5F5]">
            Technical Domains
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {thmDomains.map((dom) => (
            <div
              key={dom.title}
              className="rounded-lg border border-[#262626] bg-[#121212]/60 p-5 space-y-2 hover:border-[#34D399]/40 transition-colors"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-semibold text-[#F5F5F5]">
                  {dom.title}
                </h3>
                <span className="font-mono text-xs text-[#34D399]">
                  {dom.count}
                </span>
              </div>
              <p className="text-xs text-[#A3A3A3] font-sans leading-relaxed">
                {dom.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Practical Write-ups (Single parent section grouping all rooms) */}
      <section id="writeups" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-[#262626] pb-3">
          <div className="space-y-1">
            <span className="text-xs font-mono text-[#34D399] uppercase tracking-wider">
              Documented Solutions
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F5F5F5]">
              Practical Write-ups
            </h2>
          </div>
          <span className="font-mono text-xs text-[#737373]">
            {tryhackmeRooms.length} Rooms Available
          </span>
        </div>

        <div className="space-y-3">
          {tryhackmeRooms.map((room) => (
            <article
              key={room.id}
              className="rounded-lg border border-[#262626] bg-[#121212]/60 p-5 hover:border-[#34D399]/40 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-2 flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                  <span className="text-[#34D399]">{room.targetOS}</span>
                  <span className="text-[#525252]">·</span>
                  <span className="text-[#A3A3A3]">{room.difficulty}</span>
                  <span className="text-[#525252]">·</span>
                  <span className="text-[#F5F5F5] font-semibold">{room.flagsCaptured}</span>
                </div>
                <h3 className="text-base font-semibold text-[#F5F5F5]">
                  {room.title}
                </h3>
                <p className="text-xs text-[#A3A3A3] font-sans line-clamp-2 leading-relaxed">
                  {room.shortDescription}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {room.techniques.map((tech) => (
                    <span
                      key={tech}
                      className="rounded bg-[#171717] border border-[#262626] px-2 py-0.5 text-[11px] font-mono text-[#888888]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="shrink-0 flex flex-wrap items-center gap-3 font-mono text-xs">
                <Link
                  href={`/writeups/${room.walkthroughSlug}`}
                  className="inline-flex items-center gap-1.5 rounded bg-[#171717] border border-[#262626] px-3.5 py-1.5 text-[#F5F5F5] hover:border-[#34D399]/40 hover:text-[#34D399] transition-colors"
                >
                  <FileText className="h-3.5 w-3.5 text-[#34D399]" />
                  <span>Read Write-up</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>

                <a
                  href={room.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#737373] hover:text-[#F5F5F5] transition-colors px-2 py-1"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>

                <a
                  href={room.roomUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#737373] hover:text-[#34D399] transition-colors px-2 py-1"
                >
                  <span>THM Room</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 5. Toolchain */}
      <section id="tools" className="space-y-6">
        <div className="space-y-1">
          <span className="text-xs font-mono text-[#34D399] uppercase tracking-wider">
            Toolchain
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F5F5F5]">
            Tools Used
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {thmTools.map((tool) => (
            <span
              key={tool}
              className="inline-flex items-center gap-1.5 rounded border border-[#262626] bg-[#121212] px-3 py-1.5 font-mono text-xs text-[#F5F5F5]"
            >
              <Terminal className="h-3.5 w-3.5 text-[#34D399]" />
              <span>{tool}</span>
            </span>
          ))}
        </div>
      </section>

      {/* Footer Navigation */}
      <footer className="border-t border-[#262626] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-[#737373]">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-1.5 hover:text-[#F5F5F5] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Featured Projects</span>
        </Link>
        <Link
          href="/writeups"
          className="inline-flex items-center gap-1.5 text-[#34D399] hover:underline"
        >
          <span>View All Technical Write-ups</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </footer>
    </div>
  );
}
