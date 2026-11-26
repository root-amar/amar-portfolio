import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { allLabs } from "@/data/labs";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Shield,
  Layers,
  Terminal,
  CheckCircle2,
  FileText,
} from "lucide-react";

export const metadata: Metadata = {
  title: "INE – eJPT v2 Labs — Junior Penetration Tester Track — Amar P.",
  description:
    "Comprehensive hands-on penetration testing workspace documenting 15 completed labs and 64 captured flags across the INE eJPT v2 certification path.",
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

const ejptTools = [
  "Nmap & NSE",
  "Metasploit Framework",
  "Hydra",
  "John the Ripper",
  "SMBClient & Enum4linux",
  "Netcat",
  "Gobuster & Dirb",
  "Burp Suite Community",
  "SQLmap",
  "OpenSSL & OpenSSH",
];

const ejptDomains = [
  {
    title: "Assessment Methodologies",
    count: "4 Labs (17 Flags)",
    description:
      "Information gathering, active & passive footprinting, port scanning, service banner grabbing, SMB share enumeration, and MySQL reconnaissance.",
  },
  {
    title: "Host & Network Penetration Testing",
    count: "10 Labs (43 Flags)",
    description:
      "System exploitation, vulnerability research, Metasploit automation, RSYNC daemon auditing, WebDAV abuse, Shellshock (CVE-2014-6271), ProFTPD mod_copy RCE, anonymous Samba webshell deployment, SUID /usr/bin/find escalation, network pivoting with SSH SOCKS and Proxychains, Windows PrintSpoofer, Linux /etc/shadow PrivEsc, and FTP IIS ASPX webshell execution.",
  },
  {
    title: "Web Application Penetration Testing",
    count: "1 Lab (4 Flags)",
    description:
      "Directory fuzzing, credential brute-forcing, Local File Inclusion (LFI) to source code disclosure, and SQL injection evaluation.",
  },
];

export default function EJPTProjectPage() {
  const ejptLabs = allLabs.filter(
    (lab) => lab.platform === "INE" && !lab.id.startsWith("ine-ewpt")
  );
  const totalLabs = ejptLabs.length;
  const completedLabs = ejptLabs.filter((lab) => lab.status === "Completed").length;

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
        <span className="text-[#34D399]">INE – eJPT v2 Labs</span>
      </nav>

      {/* Project Header */}
      <header className="space-y-6 border-b border-[#262626] pb-10">
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          <span className="rounded bg-[#121212] px-2.5 py-1 border border-[#262626] text-[#34D399] uppercase tracking-wider font-semibold">
            INE Security
          </span>
          <span className="text-[#525252]">·</span>
          <span className="text-[#A3A3A3]">eLearnSecurity Junior Penetration Tester (eJPT v2)</span>
        </div>

        <div className="space-y-3">
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#F5F5F5]">
            INE — eJPT v2 Labs
          </h1>
          <p className="text-lg sm:text-xl font-mono text-[#A3A3A3] font-medium">
            Junior Penetration Tester (PTS) Track
          </p>
        </div>

        <p className="text-sm sm:text-base text-[#A3A3A3] max-w-3xl font-sans leading-relaxed">
          A hands-on, practical penetration testing workspace documenting full root-cause analysis, exploitation methodologies, flag recovery, and MITRE ATT&amp;CK mappings across all 15 official INE CTF laboratories.
        </p>

        {/* Action Bar */}
        <div className="flex flex-wrap items-center gap-4 pt-2 font-mono text-xs">
          <a
            href="https://github.com/root-amar/INE"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded bg-[#F5F5F5] text-[#090909] px-4 py-2 font-medium hover:bg-[#34D399] transition-colors"
          >
            <GithubIcon className="h-3.5 w-3.5" />
            <span>INE Repository Hub</span>
            <ExternalLink className="h-3 w-3" />
          </a>
          <Link
            href="/labs?platform=INE"
            className="inline-flex items-center gap-1.5 rounded border border-[#262626] bg-[#121212] px-4 py-2 text-[#F5F5F5] hover:border-[#34D399]/40 hover:text-[#34D399] transition-colors"
          >
            <Shield className="h-3.5 w-3.5" />
            <span>Interactive Lab Filter</span>
          </Link>
          <Link
            href="/projects/ine-ewpt"
            className="inline-flex items-center gap-1.5 rounded border border-[#262626] bg-[#121212] px-4 py-2 text-[#A3A3A3] hover:text-[#34D399] hover:border-[#34D399]/40 transition-colors"
          >
            <Layers className="h-3.5 w-3.5" />
            <span>INE – eWPT Labs</span>
            <ArrowRight className="h-3 w-3" />
          </Link>
          <Link
            href="/projects/ine/ecppt"
            className="inline-flex items-center gap-1.5 rounded border border-[#262626] bg-[#121212] px-4 py-2 text-[#A3A3A3] hover:text-[#F87171] hover:border-[#EF4444]/40 transition-colors"
          >
            <Layers className="h-3.5 w-3.5" />
            <span>INE – eCPPT Prep</span>
            <ArrowRight className="h-3 w-3" />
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
            Certification Context
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F5F5F5]">
            Project Overview
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4 text-sm text-[#A3A3A3] font-sans leading-relaxed">
            <p>
              The **eLearnSecurity Junior Penetration Tester (eJPT v2)** path is an industry-recognized offensive certification emphasizing realistic penetration testing procedures. Rather than multiple-choice theory, the curriculum demands practical competency in active scanning, host exploitation, network pivoting, vulnerability identification, and structured reporting.
            </p>
            <p>
              This workspace holds my complete, reproducible records of all 15 official INE CTF laboratories. Every lab entry includes verified commands, tool output logs, privilege escalation vectors, defensive remediations, and all 64 captured flags.
            </p>
            <p>
              Alongside the completed eJPT track, I am actively expanding into the **INE – eWPT** (Web Application Penetration Tester) syllabus, applying these foundational principles to complex web architectures and API ecosystems.
            </p>
          </div>

          {/* Authentic Badge Container */}
          <div className="lg:col-span-5 space-y-2">
            <div className="relative rounded-lg border border-[#262626] bg-[#090909] overflow-hidden p-6 flex items-center justify-center">
              <div className="relative aspect-square w-48 sm:w-56 overflow-hidden flex items-center justify-center">
                <Image
                  src="/image/ejpt-v2-badge.png"
                  alt="eJPT v2 Certification Badge"
                  fill
                  sizes="(max-width: 768px) 192px, 224px"
                  className="object-contain"
                  priority
                />
              </div>
            </div>
            <p className="text-[11px] font-mono text-[#737373] text-center">
              eJPT v2 — Junior Penetration Tester
            </p>
          </div>
        </div>
      </section>

      {/* 2. Lab Progress Tracker */}
      <section id="progress" className="space-y-6">
        <div className="space-y-1">
          <span className="text-xs font-mono text-[#34D399] uppercase tracking-wider">
            Quantitative Tracking
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F5F5F5]">
            Lab Progress
          </h2>
          <p className="text-xs text-[#737373] font-mono">
            Metrics reflect verified completions across the 15 eJPT laboratories and 64 flags.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">
          <div className="rounded-lg border border-[#262626] bg-[#121212]/60 p-4 space-y-1">
            <span className="text-[10px] text-[#737373] uppercase block">Total Documented</span>
            <span className="text-2xl font-bold text-[#F5F5F5]">{totalLabs}</span>
            <span className="text-[10px] text-[#737373] block">Official CTF Labs</span>
          </div>

          <div className="rounded-lg border border-[#262626] bg-[#121212]/60 p-4 space-y-1">
            <span className="text-[10px] text-[#737373] uppercase block">Completed</span>
            <span className="text-2xl font-bold text-[#34D399]">{completedLabs}</span>
            <span className="text-[10px] text-[#737373] block">100% Solved</span>
          </div>

          <div className="rounded-lg border border-[#262626] bg-[#121212]/60 p-4 space-y-1">
            <span className="text-[10px] text-[#737373] uppercase block">Flags Captured</span>
            <span className="text-2xl font-bold text-[#34D399]">64 / 64</span>
            <span className="text-[10px] text-[#737373] block">Flag Proof Validated</span>
          </div>

          <div className="rounded-lg border border-[#262626] bg-[#121212]/60 p-4 space-y-1">
            <span className="text-[10px] text-[#737373] uppercase block">Pass Rate</span>
            <span className="text-2xl font-bold text-[#34D399]">100%</span>
            <span className="text-[10px] text-[#737373] block">Track Completion</span>
          </div>
        </div>
      </section>

      {/* 3. Assessment Domains */}
      <section id="domains" className="space-y-6">
        <div className="space-y-1">
          <span className="text-xs font-mono text-[#34D399] uppercase tracking-wider">
            Syllabus Coverage
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F5F5F5]">
            Curriculum Domains
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {ejptDomains.map((domain) => (
            <div
              key={domain.title}
              className="rounded-lg border border-[#262626] bg-[#121212]/60 p-5 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-[#34D399] bg-[#34D399]/10 px-2 py-0.5 rounded border border-[#34D399]/30">
                  {domain.count}
                </span>
                <CheckCircle2 className="h-4 w-4 text-[#34D399]" />
              </div>
              <h3 className="text-base font-semibold text-[#F5F5F5]">{domain.title}</h3>
              <p className="text-xs text-[#888888] font-sans leading-relaxed">
                {domain.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Documented Labs Inventory */}
      <section id="labs" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#262626] pb-4">
          <div className="space-y-1">
            <span className="text-xs font-mono text-[#34D399] uppercase tracking-wider">
              Verifiable Write-ups
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F5F5F5]">
              Documented eJPT Labs
            </h2>
          </div>
          <span className="font-mono text-xs text-[#737373]">
            {ejptLabs.length} Labs Available
          </span>
        </div>

        <div className="space-y-3">
          {ejptLabs.map((lab) => (
            <article
              key={lab.id}
              className="rounded-lg border border-[#262626] bg-[#121212]/60 p-5 hover:border-[#34D399]/40 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                  <span className="text-[#34D399]">{lab.trackOrCategory}</span>
                  <span className="text-[#525252]">·</span>
                  <span className="text-[#A3A3A3]">{lab.difficulty}</span>
                  <span className="text-[#525252]">·</span>
                  <span className="text-[#F5F5F5] font-semibold">{lab.flagsOrPoints}</span>
                </div>
                <h3 className="text-base font-semibold text-[#F5F5F5]">
                  {lab.name}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {lab.techniques?.map((tech) => (
                    <span
                      key={tech}
                      className="rounded bg-[#171717] border border-[#262626] px-2 py-0.5 text-[11px] font-mono text-[#888888]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="shrink-0 flex items-center gap-3 font-mono text-xs">
                {lab.writeupSlug && (
                  <Link
                    href={`/writeups/${lab.writeupSlug}`}
                    className="inline-flex items-center gap-1.5 rounded bg-[#171717] border border-[#262626] px-3.5 py-1.5 text-[#F5F5F5] hover:border-[#34D399]/40 hover:text-[#34D399] transition-colors"
                  >
                    <FileText className="h-3.5 w-3.5 text-[#34D399]" />
                    <span>Read Write-up</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 5. Tools Utilized */}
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
          {ejptTools.map((tool) => (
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
        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="/projects/ine"
            className="hover:text-[#F5F5F5] transition-colors"
          >
            INE Tracks Hub
          </Link>
          <span className="text-[#333]">·</span>
          <Link
            href="/projects/ine-ewpt"
            className="inline-flex items-center gap-1.5 text-[#34D399] hover:underline"
          >
            <span>INE – eWPT Labs</span>
          </Link>
          <span className="text-[#333]">·</span>
          <Link
            href="/projects/ine/ecppt"
            className="inline-flex items-center gap-1.5 text-[#F87171] hover:underline"
          >
            <span>INE – eCPPT Workspace</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </footer>
    </div>
  );
}
