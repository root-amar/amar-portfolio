import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ecpptProjectMeta,
  ecpptDomains,
  ecpptCurriculumObjectives,
  ecpptModules,
  ecpptRooms,
  ecpptPowerShellSection,
  getECPPTStats,
  getRecentlyUpdatedECPPTRooms,
} from "@/data/projects/ine-ecppt";
import { ECPPTModuleBrowser } from "@/components/ecppt/ECPPTModuleBrowser";
import { ProjectRelatedContent } from "@/components/projects/ProjectRelatedContent";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  Layers,
  Shield,
} from "lucide-react";
import { allEvidence } from "@/data/evidence";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "INE — eCPPT Penetration Testing Workspace — Amar P.",
  description:
    "Independent practical learning and documentation space aligned with eLearnSecurity Certified Professional Penetration Tester (eCPPT) preparation.",
  path: "/projects/ine/ecppt",
});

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

export default function ECPPTProjectPage() {
  const stats = getECPPTStats(ecpptModules, ecpptRooms);
  const recentlyUpdated = getRecentlyUpdatedECPPTRooms(ecpptRooms);

  // Deduplicate cross-referenced writeups and knowledge topics across modules
  const uniqueWriteupRefs = Array.from(
    new Map(
      ecpptRooms.flatMap((r) => r.relatedWriteups).map((item) => [item.href, item])
    ).values()
  ).slice(0, 6);

  const ecpptRelatedLinks = [
    {
      title: "Linux & Windows Privilege Escalation Playbook",
      category: "Methodology",
      href: "/knowledge",
      type: "knowledge" as const,
    },
    {
      title: "Attacktive Directory: Kerberos Roasting & AD Compromise",
      category: "Active Directory",
      href: "/writeups/tryhackme-attacktive-directory",
      type: "writeup" as const,
    },
    {
      title: "Cyborg: Hash Cracking & SUID Privilege Escalation",
      category: "Privilege Escalation",
      href: "/writeups/tryhackme-cyborg",
      type: "writeup" as const,
    },
    {
      title: `Cybersecurity Evidence Vault (${allEvidence.length} Verified Artifacts)`,
      category: "Evidence Vault",
      href: "/evidence",
      type: "research" as const,
    },
    {
      title: "Security Research Journal & Technical Findings",
      category: "Independent Research",
      href: "/research",
      type: "research" as const,
    },
    {
      title: "eJPT v2 Track & Network Pivoting Skill Check Labs",
      category: "Network Pentesting",
      href: "/projects/ine-ejpt",
      type: "writeup" as const,
    },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 space-y-16">
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#737373]">
        <Link href="/" className="hover:text-[#F5F5F5] transition-colors">
          Home
        </Link>
        <span>/</span>
        <Link href="/#projects" className="hover:text-[#F5F5F5] transition-colors">
          Projects
        </Link>
        <span>/</span>
        <Link href="/projects/ine" className="hover:text-[#F5F5F5] transition-colors">
          INE
        </Link>
        <span>/</span>
        <span className="text-[#F87171]">eCPPT</span>
      </nav>

      {/* Header & Custom eCPPT Logo */}
      <header className="border-b border-[#262626] pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="rounded bg-[#121212] px-2.5 py-1 border border-[#EF4444]/30 text-[#F87171] uppercase tracking-wider font-semibold">
                {ecpptProjectMeta.platform}
              </span>
              <span className="text-[#525252]">·</span>
              <span className="text-[#A3A3A3]">{ecpptProjectMeta.trackCode}</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#F5F5F5]">
                {ecpptProjectMeta.title}
              </h1>
              <p className="text-base sm:text-lg font-mono text-[#A3A3A3]">
                {ecpptProjectMeta.fullCertificationName}
              </p>
            </div>

            <p className="text-sm sm:text-base text-[#A3A3A3] font-sans leading-relaxed">
              {ecpptProjectMeta.introduction}
            </p>

            {/* Independent Practice Clarification */}
            <div className="rounded-lg border border-[#262626] bg-[#121212]/70 p-4 border-l-2 border-l-[#EF4444]/70">
              <p className="text-xs text-[#A3A3A3] font-sans leading-relaxed">
                <span className="font-mono text-[#F5F5F5] font-semibold">Scope Note: </span>
                {ecpptProjectMeta.disclaimer}
              </p>
            </div>

            {/* Action Bar */}
            <div className="flex flex-wrap items-center gap-3 pt-1 font-mono text-xs">
              <Link
                href="/projects/ine"
                className="inline-flex items-center gap-1.5 rounded bg-[#F5F5F5] text-[#090909] px-4 py-2 font-medium hover:bg-[#EF4444] hover:text-[#F5F5F5] transition-colors"
              >
                <Layers className="h-3.5 w-3.5" />
                <span>INE Tracks Overview</span>
              </Link>
              <a
                href={ecpptProjectMeta.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded border border-[#262626] bg-[#121212] px-4 py-2 text-[#F5F5F5] hover:border-[#EF4444]/40 hover:text-[#F87171] transition-colors"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                <span>INE Repository</span>
                <ExternalLink className="h-3 w-3" />
              </a>
              <Link
                href="/evidence"
                className="inline-flex items-center gap-1.5 rounded border border-[#262626] bg-[#121212] px-3.5 py-2 text-[#A3A3A3] hover:border-[#EF4444]/40 hover:text-[#F87171] transition-colors"
              >
                <Shield className="h-3.5 w-3.5 text-[#F87171]" />
                <span>Evidence Vault</span>
              </Link>
              <Link
                href="/projects/ine-ejpt"
                className="inline-flex items-center gap-1.5 rounded border border-[#262626] bg-[#121212] px-3.5 py-2 text-[#A3A3A3] hover:text-[#F5F5F5] transition-colors"
              >
                <span>eJPT v2</span>
              </Link>
              <Link
                href="/projects/ine-ewpt"
                className="inline-flex items-center gap-1.5 rounded border border-[#262626] bg-[#121212] px-3.5 py-2 text-[#A3A3A3] hover:text-[#F5F5F5] transition-colors"
              >
                <span>eWPT</span>
              </Link>
            </div>
          </div>

          {/* Authentic Custom Logo Frame */}
          <div className="lg:col-span-6 space-y-2">
            <div className="relative rounded-lg border border-[#262626] bg-[#090909] p-1 flex items-center justify-center overflow-hidden">
              <div className="relative aspect-[16/10] w-full overflow-hidden flex items-center justify-center">
                <Image
                  src={ecpptProjectMeta.logoPath}
                  alt={ecpptProjectMeta.logoAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 540px"
                  className="object-contain"
                  priority
                />
              </div>
            </div>
            <p className="text-[11px] font-mono text-[#737373] text-center">
              Custom eCPPT Workspace Identifier (Personal Study Track)
            </p>
          </div>
        </div>
      </header>

      {/* 1. Dynamic Progress Tracking */}
      <section id="progress" className="space-y-6">
        <div className="space-y-1">
          <span className="text-xs font-mono text-[#F87171] uppercase tracking-wider">
            Quantitative Tracking
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F5F5F5]">
            Progress Tracking
          </h2>
          <p className="text-xs text-[#737373] font-mono">
            Progress metrics are derived exclusively from verified eCPPT room records and never mix with eJPT or eWPT statistics.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 font-mono text-xs">
          <div className="rounded-lg border border-[#262626] bg-[#121212]/60 p-4 space-y-1">
            <span className="text-[10px] text-[#737373] uppercase block">Total Modules</span>
            <span className="text-2xl font-bold text-[#F5F5F5]">{stats.totalModules}</span>
            <span className="text-[10px] text-[#737373] block">Structured Track</span>
          </div>

          <div className="rounded-lg border border-[#262626] bg-[#121212]/60 p-4 space-y-1">
            <span className="text-[10px] text-[#737373] uppercase block">Completed Rooms</span>
            <span className="text-2xl font-bold text-[#34D399]">{stats.completedRooms}</span>
            <span className="text-[10px] text-[#737373] block">Verified Finished</span>
          </div>

          <div className="rounded-lg border border-[#262626] bg-[#121212]/60 p-4 space-y-1">
            <span className="text-[10px] text-[#737373] uppercase block">In Progress</span>
            <span className="text-2xl font-bold text-[#F87171]">{stats.inProgressRooms}</span>
            <span className="text-[10px] text-[#737373] block">Active Study</span>
          </div>

          <div className="rounded-lg border border-[#262626] bg-[#121212]/60 p-4 space-y-1">
            <span className="text-[10px] text-[#737373] uppercase block">Planned Rooms</span>
            <span className="text-2xl font-bold text-[#A3A3A3]">{stats.plannedRooms}</span>
            <span className="text-[10px] text-[#737373] block">Upcoming Scope</span>
          </div>

          <div className="col-span-2 sm:col-span-1 rounded-lg border border-[#262626] bg-[#121212]/60 p-4 space-y-1">
            <span className="text-[10px] text-[#737373] uppercase block">Completion</span>
            <span className="text-2xl font-bold text-[#F5F5F5]">{stats.completionPercentage}%</span>
            <span className="text-[10px] text-[#737373] block">From Completed Only</span>
          </div>
        </div>
      </section>

      {/* 2. Technical Domains & Learning Objectives */}
      <section id="objectives" className="space-y-8">
        <div className="space-y-1">
          <span className="text-xs font-mono text-[#F87171] uppercase tracking-wider">
            Methodology Coverage
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F5F5F5]">
            Technical Domains &amp; Learning Objectives
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ecpptDomains.map((dom) => (
            <div
              key={dom.title}
              className="rounded-lg border border-[#262626] bg-[#121212]/60 p-5 space-y-2"
            >
              <h3 className="text-base font-semibold text-[#F5F5F5]">{dom.title}</h3>
              <p className="text-xs text-[#A3A3A3] font-sans leading-relaxed">
                {dom.description}
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-lg border border-[#262626] bg-[#121212]/40 p-6 space-y-4">
          <h3 className="text-sm font-mono uppercase tracking-wider text-[#F5F5F5]">
            Core Preparation Objectives
          </h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2.5 text-xs text-[#A3A3A3] font-sans">
            {ecpptCurriculumObjectives.map((obj) => (
              <li key={obj} className="flex items-start gap-2.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#737373] shrink-0 mt-0.5" />
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. Practical Lab Collection (Modules 01 - 10) */}
      <section id="modules" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-[#262626] pb-3">
          <div className="space-y-1">
            <span className="text-xs font-mono text-[#F87171] uppercase tracking-wider">
              Structured Curriculum
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F5F5F5]">
              Practical Modules &amp; Lab Collection
            </h2>
          </div>
          <span className="font-mono text-xs text-[#737373]">
            {stats.totalModules} Modules · {stats.totalRooms} Scoped Rooms
          </span>
        </div>

        <ECPPTModuleBrowser modules={ecpptModules} rooms={ecpptRooms} />
      </section>

      {/* 3b. PowerShell for Pentesters (GitHub eCPPT/powershell for pentester) */}
      <section id="powershell-for-pentesters" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-[#262626] pb-3">
          <div className="space-y-1">
            <span className="text-xs font-mono text-[#F87171] uppercase tracking-wider">
              {ecpptPowerShellSection.subtitle}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F5F5F5]">
              {ecpptPowerShellSection.title}
            </h2>
          </div>
          <a
            href={ecpptPowerShellSection.githubFolderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[#A3A3A3] hover:text-[#F87171] transition-colors"
          >
            <GithubIcon className="h-3.5 w-3.5" />
            <span>Open GitHub Folder</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>

        <p className="text-sm text-[#A3A3A3] font-sans leading-relaxed max-w-3xl">
          {ecpptPowerShellSection.description}
        </p>

        {/* Topics Covered */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {ecpptPowerShellSection.topics.map((topic) => (
            <div
              key={topic.title}
              className="rounded-lg border border-[#262626] bg-[#121212]/60 p-4 space-y-2"
            >
              <h3 className="text-sm font-mono font-semibold text-[#F5F5F5]">
                {topic.title}
              </h3>
              <p className="text-xs text-[#A3A3A3] font-sans leading-relaxed">
                {topic.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Walkthroughs */}
        <div className="space-y-4">
          <h3 className="text-sm font-mono uppercase tracking-wider text-[#A3A3A3]">
            Documented Walkthroughs
          </h3>
          <div className="grid grid-cols-1 gap-4">
            {ecpptPowerShellSection.walkthroughs.map((item) => (
              <div
                key={item.portfolioHref}
                className="rounded-lg border border-[#262626] bg-[#121212]/70 p-5 sm:p-6 space-y-4 hover:border-[#EF4444]/40 transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="space-y-1">
                    <span className="text-[11px] font-mono text-[#F87171] uppercase tracking-wider block">
                      {item.targets}
                    </span>
                    <h4 className="text-lg font-bold text-[#F5F5F5]">
                      {item.title}
                    </h4>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 font-mono text-xs shrink-0">
                    <Link
                      href={item.portfolioHref}
                      className="inline-flex items-center gap-1.5 rounded bg-[#F5F5F5] text-[#090909] px-3.5 py-1.5 font-medium hover:bg-[#EF4444] hover:text-[#F5F5F5] transition-colors"
                    >
                      <span>Read Walkthrough</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <a
                      href={item.githubFileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded border border-[#262626] bg-[#0c0c0c] px-3.5 py-1.5 text-[#F5F5F5] hover:border-[#EF4444]/40 hover:text-[#F87171] transition-colors"
                    >
                      <GithubIcon className="h-3.5 w-3.5" />
                      <span>GitHub README</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[#A3A3A3] font-sans leading-relaxed">
                  {item.summary}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {item.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded bg-[#171717] border border-[#262626] px-2 py-0.5 text-[11px] font-mono text-[#A3A3A3]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Recently Updated Labs */}
      <section id="recent" className="space-y-6">
        <div className="space-y-1 border-b border-[#262626] pb-3">
          <span className="text-xs font-mono text-[#F87171] uppercase tracking-wider">
            Activity Ledger
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F5F5F5]">
            Recently Updated Labs
          </h2>
        </div>

        {recentlyUpdated.length === 0 ? (
          <div className="rounded-lg border border-dashed border-[#262626] bg-[#121212]/30 p-8 text-center space-y-2">
            <Clock className="h-5 w-5 text-[#737373] mx-auto" />
            <h3 className="text-sm font-semibold text-[#F5F5F5]">
              No Completed or Active Labs Logged Yet
            </h3>
            <p className="text-xs text-[#737373] font-sans max-w-lg mx-auto leading-relaxed">
              All 10 modules are initialized in their planned state. Once hands-on labs are completed and documented in <code className="text-[#A3A3A3] font-mono">src/data/projects/ine-ecppt.ts</code>, updated rooms will appear here automatically.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recentlyUpdated.map((room) => (
              <Link
                key={room.slug}
                href={`/projects/ine/ecppt/${room.slug}`}
                className="rounded-lg border border-[#262626] bg-[#121212]/60 p-5 space-y-2 hover:border-[#EF4444]/40 transition-colors"
              >
                <div className="flex items-center justify-between font-mono text-xs text-[#737373]">
                  <span className="text-[#F87171]">Module {room.moduleNumber}</span>
                  <span>{room.completedAt || room.updatedAt}</span>
                </div>
                <h3 className="text-base font-semibold text-[#F5F5F5]">{room.title}</h3>
                <p className="text-xs text-[#A3A3A3] font-sans line-clamp-2">{room.description}</p>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* 5. Connected Notes & Relevant Write-ups */}
      <ProjectRelatedContent
        title="Connected Research, Playbooks & Write-ups"
        links={ecpptRelatedLinks}
      />

      {uniqueWriteupRefs.length > 0 && (
        <section className="space-y-4">
          <h3 className="text-sm font-mono uppercase tracking-wider text-[#A3A3A3]">
            Directly Referenced Module Walkthroughs
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {uniqueWriteupRefs.map((ref) => (
              <Link
                key={ref.href}
                href={ref.href}
                className="rounded border border-[#262626] bg-[#0c0c0c] p-4 space-y-1.5 hover:border-[#EF4444]/40 transition-colors"
              >
                <div className="flex items-center justify-between font-mono text-[11px] text-[#737373]">
                  <span>Related Walkthrough</span>
                  <ArrowRight className="h-3 w-3 text-[#F87171]" />
                </div>
                <h4 className="text-xs font-mono font-semibold text-[#F5F5F5]">
                  {ref.label}
                </h4>
                {ref.note && (
                  <p className="text-[11px] font-sans text-[#A3A3A3] line-clamp-2">
                    {ref.note}
                  </p>
                )}
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Footer Navigation */}
      <footer className="border-t border-[#262626] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-[#737373]">
        <Link
          href="/projects/ine"
          className="inline-flex items-center gap-1.5 hover:text-[#F5F5F5] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to INE Overview</span>
        </Link>
        <div className="flex flex-wrap items-center gap-4">
          <Link href="/projects/ine-ejpt" className="hover:text-[#F5F5F5] transition-colors">
            INE — eJPT v2
          </Link>
          <span className="text-[#333]">·</span>
          <Link href="/projects/ine-ewpt" className="hover:text-[#F5F5F5] transition-colors">
            INE — eWPT
          </Link>
          <span className="text-[#333]">·</span>
          <Link href="/labs" className="hover:text-[#F5F5F5] transition-colors">
            Lab Tracker
          </Link>
        </div>
      </footer>
    </div>
  );
}
