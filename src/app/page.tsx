import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Hero } from "@/components/hero/Hero";
import { RecentlyInTheLab } from "@/components/home/RecentlyInTheLab";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { featuredProjects } from "@/data/projects";
import { allLabs } from "@/data/labs";
import { ecpptModules, ecpptProjectMeta, ecpptRooms, getECPPTStats } from "@/data/projects/ine-ecppt";
import walkthroughsData from "@/data/walkthroughs-index.json";
import { knowledgeItems } from "@/data/knowledge";
import { ArrowRight } from "lucide-react";
import { SITE_DESCRIPTION, SITE_TITLE, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  path: "/",
});

export default function HomePage() {
  // Select top recent write-ups across all platforms for the editorial list (sorted newest first)
  const recentWriteups = [...walkthroughsData]
    .sort((a, b) => (b.date || "").localeCompare(a.date || ""))
    .slice(0, 5);
  const ecpptStats = getECPPTStats(ecpptModules, ecpptRooms);

  return (
    <div className="space-y-20 sm:space-y-24 pb-24">
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Recently in the Lab (Live Operational Activity Feed) */}
      <RecentlyInTheLab limit={6} />

      {/* 3. Featured Research Section (Editorial Research Archive) */}
      <section id="projects" className="mx-auto max-w-6xl px-4 sm:px-6 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#262626] pb-4">
          <div className="space-y-1">
            <span className="text-xs font-mono text-[#34D399] uppercase tracking-wider">
              Research &amp; Exploitation
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F5F5]">
              Featured Projects
            </h2>
          </div>
          <Link
            href="/labs"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#A3A3A3] hover:text-[#34D399] transition-colors"
          >
            <span>View all {allLabs.length} completed labs</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Alternating Project Showcase */}
        <div className="space-y-10 sm:space-y-12">
          {featuredProjects.map((project, idx) => (
            <div key={project.id} className="space-y-6">
              <ProjectCard project={project} index={idx} />

              {/* Integrated INE eCPPT Sub-Track Extension directly under the INE tracks */}
              {project.id === "ine-ewpt" && (
                <div className="rounded-xl border border-[#262626] bg-[#121212]/40 p-5 sm:p-6 hover:border-[#EF4444]/40 transition-colors">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                    <div className="lg:col-span-6 rounded-lg border border-[#262626] bg-[#090909] p-1 flex items-center justify-center overflow-hidden">
                      <div className="relative aspect-[16/10] w-full overflow-hidden flex items-center justify-center">
                        <Image
                          src={ecpptProjectMeta.logoPath}
                          alt={ecpptProjectMeta.logoAlt}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 520px"
                          className="object-contain"
                        />
                      </div>
                    </div>

                    <div className="lg:col-span-6 space-y-3">
                      <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                        <span className="text-[#F87171] uppercase tracking-wider font-semibold">
                          INE · Independent Study Track
                        </span>
                        <span className="text-[#525252]">/</span>
                        <span className="text-[#A3A3A3]">
                          {ecpptProjectMeta.fullCertificationName}
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-bold text-[#F5F5F5] tracking-tight">
                        {ecpptProjectMeta.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-[#A3A3A3] font-sans leading-relaxed">
                        {ecpptProjectMeta.introduction}
                      </p>

                      <div className="flex flex-wrap gap-6 py-2 border-y border-[#262626] font-mono text-xs">
                        <div>
                          <span className="text-[10px] text-[#737373] uppercase block">
                            Modules Scoped
                          </span>
                          <span className="text-[#F5F5F5] font-semibold">
                            {ecpptStats.totalModules} Modules
                          </span>
                        </div>
                        <div>
                          <span className="text-[10px] text-[#737373] uppercase block">
                            Completed Rooms
                          </span>
                          <span className="text-[#F5F5F5] font-semibold">
                            {ecpptStats.completedRooms} / {ecpptStats.totalRooms}
                          </span>
                        </div>
                        <div>
                          <span className="text-[10px] text-[#737373] uppercase block">
                            Track Status
                          </span>
                          <span className="text-[#F87171] font-semibold">
                            Planned Workspace
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 pt-1 font-mono text-xs">
                        <Link
                          href="/projects/ine/ecppt"
                          className="inline-flex items-center gap-1.5 text-[#F87171] hover:underline font-medium"
                        >
                          <span>Open eCPPT Workspace</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                        <Link
                          href="/projects/ine"
                          className="inline-flex items-center gap-1 text-[#A3A3A3] hover:text-[#F5F5F5] transition-colors"
                        >
                          <span>All INE Tracks (eJPT · eWPT · eCPPT)</span>
                          <ArrowRight className="h-3 w-3" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 3. Recent Write-ups (Clean Editorial List, Text-Focused) */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#262626] pb-4">
          <div className="space-y-1">
            <span className="text-xs font-mono text-[#34D399] uppercase tracking-wider">
              Methodology &amp; Documentation
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F5F5]">
              Recent Write-ups
            </h2>
          </div>
          <Link
            href="/writeups"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#A3A3A3] hover:text-[#34D399] transition-colors"
          >
            <span>All write-ups ({walkthroughsData.length})</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Editorial Publication List */}
        <div className="divide-y divide-[#262626]">
          {recentWriteups.map((item) => (
            <Link
              key={item.slug}
              href={`/writeups/${item.slug}`}
              className="group flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-4 sm:py-5 transition-colors hover:bg-[#121212]/50 px-2 sm:px-3 rounded-lg -mx-2 sm:-mx-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6 flex-1 min-w-0">
                <span className="text-xs font-mono text-[#34D399] uppercase tracking-wider sm:w-28 shrink-0">
                  {item.platform}
                </span>
                <div className="space-y-1 min-w-0">
                  <h3 className="text-base sm:text-lg font-semibold text-[#F5F5F5] group-hover:text-[#34D399] transition-colors truncate">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#737373] font-sans truncate">
                    {item.category} {item.targetOS ? `· ${item.targetOS}` : ""} {item.cvss ? `· CVSS ${item.cvss.score}` : ""}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 shrink-0 font-mono text-xs text-[#737373] self-end sm:self-center">
                <span className="hidden sm:inline">{item.date}</span>
                <ArrowRight className="h-4 w-4 text-[#525252] group-hover:text-[#34D399] group-hover:translate-x-1 transition-all" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Knowledge Base (Editorial List, Text-Focused) */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#262626] pb-4">
          <div className="space-y-1">
            <span className="text-xs font-mono text-[#34D399] uppercase tracking-wider">
              Technical Principles &amp; Notes
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F5F5]">
              Knowledge Base
            </h2>
          </div>
          <Link
            href="/knowledge"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#A3A3A3] hover:text-[#34D399] transition-colors"
          >
            <span>Explore all {knowledgeItems.length} topics</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Clean Editorial Topic List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {knowledgeItems.slice(0, 6).map((k) => (
            <Link
              key={k.id}
              href="/knowledge"
              className="group p-5 rounded-lg border border-[#262626] bg-[#121212]/50 hover:border-[#34D399]/40 hover:bg-[#121212] transition-colors flex flex-col justify-between space-y-3"
            >
              <div className="space-y-1.5">
                <span className="text-[11px] font-mono text-[#34D399] uppercase tracking-wider">
                  {k.domain}
                </span>
                <h3 className="text-base font-bold text-[#F5F5F5] group-hover:text-[#34D399] transition-colors">
                  {k.title}
                </h3>
                <p className="text-xs text-[#A3A3A3] font-sans leading-relaxed line-clamp-2">
                  {k.summary}
                </p>
              </div>

              <div className="pt-2 border-t border-[#1f1f1f] flex items-center justify-between text-[11px] font-mono text-[#737373]">
                <span>Tools: {k.keyTools.slice(0, 3).join(", ")}</span>
                <span className="text-[#34D399] group-hover:underline">Read note →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. About Section (Short Editorial Overview) */}
      <section id="about" className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="border border-[#262626] bg-[#121212]/50 rounded-xl p-8 sm:p-10 space-y-6">
          <div className="space-y-1">
            <span className="text-xs font-mono text-[#34D399] uppercase tracking-wider">
              Profile &amp; Approach
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#F5F5F5] tracking-tight">
              About Amar P.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm text-[#A3A3A3] font-sans leading-relaxed">
            <div className="space-y-4">
              <p>
                I am a penetration tester and security researcher committed to practical, reproducible vulnerability research. My work focuses on real attack surfaces: web application logic flaws, system privilege escalation, network protocol exploitation, and defensive remediation.
              </p>
              <p>
                Rather than relying on automated scanners or theory, every finding is verified through command-line execution, source code inspection, and verifiable proof-of-concept exploits.
              </p>
            </div>

            <div className="space-y-4">
              <p>
                All lab solutions and CTF challenges are documented with step-by-step terminal syntax, visual evidence, MITRE ATT&amp;CK® technique alignments, and actionable hardening recommendations.
              </p>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[#34D399] hover:underline font-medium"
                >
                  <span>Learn more about my background, education &amp; tool stack</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
