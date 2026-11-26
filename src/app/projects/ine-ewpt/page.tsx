import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ewptProjectMeta,
  ewptLabs,
  ewptLearningObjectives,
  ewptToolCatalog,
  getEWPTStats,
  getEWPTToolsUsed,
  getEWPTSkills,
  isObjectiveCompleted,
} from "@/data/projects/ine-ewpt";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Shield,
  Layers,
  CheckCircle2,
  Circle,
  Clock,
  Wrench,
  FileText,
} from "lucide-react";

export const metadata: Metadata = {
  title: "INE – eWPT Labs — Web Application Penetration Testing — Amar P.",
  description:
    "Practical web application penetration testing workspace documenting hands-on labs, vulnerability analysis, and exploitation techniques across the INE eWPT certification path.",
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

export default function EWPTProjectPage() {
  const stats = getEWPTStats(ewptLabs);
  const toolsUsed = getEWPTToolsUsed(ewptLabs);
  const skillsDeveloped = getEWPTSkills(ewptLabs);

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
        <span className="text-[#34D399]">INE – eWPT Labs</span>
      </nav>

      {/* Project Header */}
      <header className="space-y-6 border-b border-[#262626] pb-10">
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          <span className="rounded bg-[#121212] px-2.5 py-1 border border-[#262626] text-[#34D399] uppercase tracking-wider font-semibold">
            {ewptProjectMeta.platform} Security
          </span>
          <span className="text-[#525252]">·</span>
          <span className="text-[#A3A3A3]">{ewptProjectMeta.certificationTrack}</span>
        </div>

        <div className="space-y-3">
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#F5F5F5]">
            {ewptProjectMeta.title}
          </h1>
          <p className="text-lg sm:text-xl font-mono text-[#A3A3A3] font-medium">
            {ewptProjectMeta.subtitle}
          </p>
        </div>

        <p className="text-sm sm:text-base text-[#A3A3A3] max-w-3xl font-sans leading-relaxed">
          {ewptProjectMeta.description}
        </p>

        {/* Action Bar */}
        <div className="flex flex-wrap items-center gap-4 pt-2 font-mono text-xs">
          <a
            href={ewptProjectMeta.sourceRepo}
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
            <span>View All INE Labs</span>
          </Link>
          <Link
            href="/projects/ine-ejpt"
            className="inline-flex items-center gap-1.5 rounded border border-[#262626] bg-[#121212] px-4 py-2 text-[#A3A3A3] hover:text-[#34D399] hover:border-[#34D399]/40 transition-colors"
          >
            <Layers className="h-3.5 w-3.5" />
            <span>INE – eJPT v2 Labs</span>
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
            <span>Back to Featured Projects</span>
          </Link>
        </div>
      </header>

      {/* 1. Project Overview */}
      <section id="overview" className="space-y-6">
        <div className="space-y-1">
          <span className="text-xs font-mono text-[#34D399] uppercase tracking-wider">
            Curriculum &amp; Purpose
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F5F5F5]">
            Project Overview
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4 text-sm text-[#A3A3A3] font-sans leading-relaxed">
            <p>
              The **eLearnSecurity Web Application Penetration Tester (eWPT)** track through **INE Security** is a professional offensive testing path designed to develop hands-on expertise in identifying, exploiting, and remediating vulnerabilities across modern web application stacks.
            </p>
            <p>
              Unlike theoretical certifications or automated vulnerability scanning exercises, the eWPT curriculum requires practitioners to perform deep manual security assessments. Testing encompasses HTTP protocol mechanics, complex authentication and authorization architectures, business logic flaws, input handling vulnerabilities (such as SQL injection, XSS, and LFI/RFI), and secure REST API auditing.
            </p>
            <p>
              This dedicated project ledger tracks my progression through the eWPT syllabus, maintaining verifiable, command-line accurate documentation, visual proof-of-concept evidence, and defensive hardening configurations for every completed challenge.
            </p>
          </div>

          {/* Authentic Certification Badge Container */}
          <div className="lg:col-span-5 space-y-2">
            <div className="relative rounded-lg border border-[#262626] bg-[#090909] overflow-hidden p-6 flex items-center justify-center">
              <div className="relative aspect-square w-48 sm:w-56 overflow-hidden flex items-center justify-center">
                <Image
                  src="/image/eWPT Cybersecurity Shield Badge.png"
                  alt="eWPT Cybersecurity Shield Badge"
                  fill
                  sizes="(max-width: 768px) 192px, 224px"
                  className="object-contain"
                  priority
                />
              </div>
            </div>
            <p className="text-[11px] font-mono text-[#737373] text-center">
              eWPT — Web Application Penetration Testing
            </p>
          </div>
        </div>
      </section>

      {/* 2. Dynamic Lab Progress Tracker */}
      <section id="progress" className="space-y-6">
        <div className="space-y-1">
          <span className="text-xs font-mono text-[#34D399] uppercase tracking-wider">
            Quantitative Tracking
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F5F5F5]">
            Lab Progress
          </h2>
          <p className="text-xs text-[#737373] font-mono">
            Metrics are computed dynamically from eWPT lab records and kept strictly independent from eJPT statistics.
          </p>
        </div>

        {/* Dynamic Metric Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 font-mono text-xs">
          <div className="rounded-lg border border-[#262626] bg-[#121212]/60 p-4 space-y-1">
            <span className="text-[10px] text-[#737373] uppercase block">Total Documented</span>
            <span className="text-2xl font-bold text-[#F5F5F5]">{stats.total}</span>
            <span className="text-[10px] text-[#737373] block">Labs Logged</span>
          </div>

          <div className="rounded-lg border border-[#262626] bg-[#121212]/60 p-4 space-y-1">
            <span className="text-[10px] text-[#737373] uppercase block">Completed</span>
            <span className="text-2xl font-bold text-[#34D399]">{stats.completed}</span>
            <span className="text-[10px] text-[#737373] block">100% Solved</span>
          </div>

          <div className="rounded-lg border border-[#262626] bg-[#121212]/60 p-4 space-y-1">
            <span className="text-[10px] text-[#737373] uppercase block">In Progress</span>
            <span className="text-2xl font-bold text-[#F59E0B]">{stats.inProgress}</span>
            <span className="text-[10px] text-[#737373] block">Active Testing</span>
          </div>

          <div className="rounded-lg border border-[#262626] bg-[#121212]/60 p-4 space-y-1">
            <span className="text-[10px] text-[#737373] uppercase block">Pending</span>
            <span className="text-2xl font-bold text-[#A3A3A3]">{stats.pending}</span>
            <span className="text-[10px] text-[#737373] block">Upcoming</span>
          </div>

          <div className="col-span-2 sm:col-span-1 rounded-lg border border-[#262626] bg-[#121212]/60 p-4 space-y-1">
            <span className="text-[10px] text-[#737373] uppercase block">Completion Rate</span>
            <span className="text-2xl font-bold text-[#34D399]">{stats.percentage}%</span>
            <span className="text-[10px] text-[#737373] block">Path Progress</span>
          </div>
        </div>

        {/* Empty State Banner when no labs are logged yet */}
        {stats.total === 0 && (
          <div className="rounded-lg border border-dashed border-[#262626] bg-[#121212]/30 p-8 text-center space-y-3">
            <div className="mx-auto w-10 h-10 rounded-full bg-[#171717] border border-[#262626] flex items-center justify-center text-[#737373]">
              <Clock className="h-5 w-5" />
            </div>
            <div className="space-y-1 max-w-md mx-auto">
              <h3 className="text-sm font-semibold text-[#F5F5F5]">
                Lab Inventory Initialized (0 Documented Labs)
              </h3>
              <p className="text-xs text-[#737373] font-sans leading-relaxed">
                No completed eWPT labs have been committed to this portfolio view yet. As labs and walkthroughs are added to <code className="text-[#A3A3A3] font-mono">src/data/projects/ine-ewpt.ts</code>, their metrics, execution methodologies, and evidence screenshots will populate here automatically.
              </p>
            </div>
          </div>
        )}
      </section>

      {/* 3. Learning Objectives */}
      <section id="objectives" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#262626] pb-4">
          <div className="space-y-1">
            <span className="text-xs font-mono text-[#34D399] uppercase tracking-wider">
              Curriculum Taxonomy
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F5F5F5]">
              Learning Objectives
            </h2>
            <p className="text-xs text-[#737373] font-mono">
              Objectives are only marked as completed when verified by documented lab evidence.
            </p>
          </div>
          <div className="font-mono text-xs text-[#737373]">
            <span>
              {ewptLearningObjectives.filter((obj) => isObjectiveCompleted(obj, ewptLabs)).length} of{" "}
              {ewptLearningObjectives.length} Objectives Verified
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {ewptLearningObjectives.map((obj) => {
            const completed = isObjectiveCompleted(obj, ewptLabs);
            return (
              <div
                key={obj.id}
                className={`rounded-lg border p-4 space-y-2.5 transition-colors ${
                  completed
                    ? "border-[#34D399]/40 bg-[#121212]/80"
                    : "border-[#262626] bg-[#121212]/40"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-semibold text-[#F5F5F5] leading-snug">
                    {obj.title}
                  </h3>
                  {completed ? (
                    <span className="shrink-0 flex items-center gap-1 text-[10px] font-mono text-[#34D399] bg-[#34D399]/10 px-2 py-0.5 rounded border border-[#34D399]/30">
                      <CheckCircle2 className="h-3 w-3" />
                      <span>Completed</span>
                    </span>
                  ) : (
                    <span className="shrink-0 flex items-center gap-1 text-[10px] font-mono text-[#737373] bg-[#171717] px-2 py-0.5 rounded border border-[#262626]">
                      <Circle className="h-2.5 w-2.5" />
                      <span>Pending</span>
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#888888] font-sans leading-relaxed">
                  {obj.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Practical Write-ups */}
      <section id="writeups" className="space-y-6">
        <div className="space-y-1">
          <span className="text-xs font-mono text-[#34D399] uppercase tracking-wider">
            Technical Evidence
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F5F5F5]">
            Practical Write-ups
          </h2>
          <p className="text-xs text-[#737373] font-mono">
            Step-by-step offensive testing notes, attack chains, and remediation guidance for completed eWPT labs.
          </p>
        </div>

        {ewptLabs.length === 0 ? (
          <div className="rounded-lg border border-dashed border-[#262626] bg-[#121212]/30 p-8 text-center space-y-3">
            <div className="mx-auto w-10 h-10 rounded-full bg-[#171717] border border-[#262626] flex items-center justify-center text-[#737373]">
              <FileText className="h-5 w-5" />
            </div>
            <div className="space-y-1 max-w-md mx-auto">
              <h3 className="text-sm font-semibold text-[#F5F5F5]">
                No eWPT Write-ups Published Yet
              </h3>
              <p className="text-xs text-[#737373] font-sans leading-relaxed">
                As technical walkthroughs are documented for eWPT challenges, each write-up will feature reconnaissance steps, vulnerability analysis, exploitation methodologies, evidence screenshots, and defensive remediation.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {ewptLabs.map((lab) => (
              <article
                key={lab.id}
                className="rounded-lg border border-[#262626] bg-[#121212]/60 p-6 space-y-4 hover:border-[#34D399]/40 transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#262626] pb-4">
                  <div className="space-y-1">
                    <span className="text-xs font-mono text-[#34D399] uppercase tracking-wider">
                      {lab.category}
                    </span>
                    <h3 className="text-lg font-bold text-[#F5F5F5]">{lab.title}</h3>
                  </div>
                  <div className="flex items-center gap-3 font-mono text-xs">
                    <span className="rounded bg-[#171717] border border-[#262626] px-2 py-0.5 text-[#A3A3A3]">
                      {lab.difficulty}
                    </span>
                    {lab.completionDate && (
                      <span className="text-[#737373]">{lab.completionDate}</span>
                    )}
                  </div>
                </div>

                <p className="text-sm text-[#A3A3A3] font-sans leading-relaxed">
                  {lab.shortDescription}
                </p>

                {lab.objective && (
                  <div className="rounded bg-[#0c0c0c] border border-[#262626] p-3 text-xs font-mono space-y-1">
                    <span className="text-[#34D399] font-semibold block">Objective:</span>
                    <p className="text-[#A3A3A3]">{lab.objective}</p>
                  </div>
                )}

                {/* Tools Used in Lab */}
                {lab.toolsUsed.length > 0 && (
                  <div className="flex flex-wrap items-center gap-2 pt-2 text-xs font-mono">
                    <span className="text-[#737373]">Tools:</span>
                    {lab.toolsUsed.map((tool) => (
                      <span
                        key={tool}
                        className="rounded bg-[#171717] border border-[#262626] px-2 py-0.5 text-[11px] text-[#A3A3A3]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                )}

                {lab.writeupRoute && (
                  <div className="pt-2">
                    <Link
                      href={lab.writeupRoute}
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-[#34D399] hover:underline font-medium"
                    >
                      <span>Read Technical Walkthrough</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </section>

      {/* 5. Tools Used */}
      <section id="tools" className="space-y-6">
        <div className="space-y-1">
          <span className="text-xs font-mono text-[#34D399] uppercase tracking-wider">
            Assessment Toolkit
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F5F5F5]">
            Tools Used
          </h2>
          <p className="text-xs text-[#737373] font-mono">
            Tools are cataloged according to the eWPT syllabus, and only marked as active when explicitly logged in completed labs.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {ewptToolCatalog.map((tool) => {
            const isUsed = toolsUsed.includes(tool);
            return (
              <div
                key={tool}
                className={`rounded-lg border p-4 space-y-1.5 transition-colors ${
                  isUsed
                    ? "border-[#34D399]/40 bg-[#121212]/80"
                    : "border-[#262626] bg-[#121212]/30"
                }`}
              >
                <div className="flex items-center gap-2">
                  <Wrench className={`h-3.5 w-3.5 ${isUsed ? "text-[#34D399]" : "text-[#525252]"}`} />
                  <span className={`text-xs font-mono font-semibold ${isUsed ? "text-[#F5F5F5]" : "text-[#737373]"}`}>
                    {tool}
                  </span>
                </div>
                <span className="text-[10px] font-mono text-[#737373] block">
                  {isUsed ? "Documented in Labs" : "Curriculum Tool (Pending Lab)"}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. Skills Developed */}
      <section id="skills" className="space-y-6">
        <div className="space-y-1">
          <span className="text-xs font-mono text-[#34D399] uppercase tracking-wider">
            Competencies &amp; Methodologies
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F5F5F5]">
            Skills Developed
          </h2>
          <p className="text-xs text-[#737373] font-mono">
            Practical skills indexed dynamically from completed lab execution rather than pre-claimed assumptions.
          </p>
        </div>

        {skillsDeveloped.length === 0 ? (
          <div className="rounded-lg border border-dashed border-[#262626] bg-[#121212]/30 p-6 text-center">
            <p className="text-xs text-[#737373] font-mono">
              Skills will be automatically derived and highlighted as labs are completed and logged.
            </p>
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            {skillsDeveloped.map((skill) => (
              <span
                key={skill}
                className="rounded-lg border border-[#34D399]/30 bg-[#121212] px-3 py-1.5 text-xs font-mono text-[#F5F5F5]"
              >
                {skill}
              </span>
            ))}
          </div>
        )}
      </section>

      {/* Bottom Navigation */}
      <footer className="pt-8 border-t border-[#262626] flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-[#737373]">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-1.5 hover:text-[#34D399] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Featured Projects</span>
        </Link>
        <div className="flex items-center gap-4">
          <Link href="/projects/ine" className="hover:text-[#F5F5F5] transition-colors">
            INE Hub
          </Link>
          <span className="text-[#333]">·</span>
          <Link href="/projects/ine-ejpt" className="text-[#34D399] hover:underline transition-colors">
            INE – eJPT v2 Track
          </Link>
          <span className="text-[#333]">·</span>
          <Link href="/projects/ine/ecppt" className="text-[#F87171] hover:underline transition-colors">
            INE – eCPPT Prep
          </Link>
          <span className="text-[#333]">·</span>
          <Link href="/labs" className="hover:text-[#F5F5F5] transition-colors">
            All Labs Tracker
          </Link>
          <span className="text-[#333]">·</span>
          <Link href="/writeups" className="hover:text-[#F5F5F5] transition-colors">
            Write-up Archive
          </Link>
        </div>
      </footer>
    </div>
  );
}
