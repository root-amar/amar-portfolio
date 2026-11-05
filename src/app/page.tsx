import Link from "next/link";
import { Hero } from "@/components/hero/Hero";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { featuredProjects } from "@/data/projects";
import { allLabs } from "@/data/labs";
import walkthroughsData from "@/data/walkthroughs-index.json";
import { knowledgeItems } from "@/data/knowledge";
import { ArrowRight } from "lucide-react";

export default function HomePage() {
  const featuredWriteups = [
    walkthroughsData.find((w) => w.slug === "ine-host-networking-ctf-1") || walkthroughsData[0],
    walkthroughsData.find((w) => w.slug === "pg-templates-ssti") || walkthroughsData[1],
    walkthroughsData.find((w) => w.slug === "cyborg") || walkthroughsData[2],
  ];

  return (
    <div className="space-y-16 pb-20">
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Featured Projects Section */}
      <section id="projects" className="mx-auto max-w-6xl px-4 sm:px-6 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#262626] pb-4">
          <div className="space-y-1">
            <span className="text-xs font-mono text-[#34D399] uppercase tracking-wider">
              Core Training & Research
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F5F5F5]">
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

        {/* Featured Projects - Editorial Alternating Showcase */}
        <div className="space-y-10 sm:space-y-12">
          {featuredProjects.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      </section>

      {/* 3. Selected Technical Write-ups */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#262626] pb-4">
          <div className="space-y-1">
            <span className="text-xs font-mono text-[#34D399] uppercase tracking-wider">
              Methodology & Proof-of-Concepts
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F5F5F5]">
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredWriteups.map((item) => (
            <article
              key={item.slug}
              className="flex flex-col justify-between rounded-lg border border-[#262626] bg-[#121212] p-5 space-y-4 hover:border-[#34D399]/40 transition-colors"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 font-mono text-xs">
                  <span className="text-[#34D399] font-medium">{item.platform}</span>
                  {item.cvss ? (
                    <span className="text-[#A3A3A3] border border-[#262626] bg-[#181818] px-2 py-0.5 rounded text-[10px]">
                      CVSS {item.cvss.score} ({item.cvss.severity})
                    </span>
                  ) : (
                    <span className="text-[#A3A3A3] border border-[#262626] bg-[#181818] px-2 py-0.5 rounded text-[10px]">
                      {item.difficulty}
                    </span>
                  )}
                </div>
                <h3 className="text-base font-bold text-[#F5F5F5] leading-snug line-clamp-2">
                  <Link href={`/writeups/${item.slug}`} className="hover:text-[#34D399] transition-colors">
                    {item.title}
                  </Link>
                </h3>
                <p className="text-xs text-[#A3A3A3] font-sans leading-relaxed line-clamp-3">
                  {item.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-[#262626] flex items-center justify-between font-mono text-xs">
                <span className="text-[#737373] text-[11px]">{item.flagsCaptured}</span>
                <Link
                  href={`/writeups/${item.slug}`}
                  className="inline-flex items-center gap-1 text-[#34D399] hover:underline"
                >
                  <span>Read Walkthrough</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. Knowledge Base Preview */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#262626] pb-4">
          <div className="space-y-1">
            <span className="text-xs font-mono text-[#34D399] uppercase tracking-wider">
              Technical Principles & Runbooks
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F5F5F5]">
              Knowledge Base
            </h2>
          </div>
          <Link
            href="/knowledge"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#A3A3A3] hover:text-[#34D399] transition-colors"
          >
            <span>Explore all 8 domains</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {knowledgeItems.slice(0, 4).map((k) => (
            <div
              key={k.id}
              className="rounded-lg border border-[#262626] bg-[#121212] p-5 space-y-2.5 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <span className="text-[10px] font-mono uppercase text-[#34D399] tracking-wider block">
                  {k.domain}
                </span>
                <h4 className="text-sm font-bold text-[#F5F5F5] leading-snug">
                  {k.title}
                </h4>
                <p className="text-xs text-[#A3A3A3] font-sans leading-relaxed line-clamp-2">
                  {k.summary}
                </p>
              </div>
              <div className="pt-2 text-[10px] font-mono text-[#737373]">
                Tools: {k.keyTools.slice(0, 3).join(", ")}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. About Summary */}
      <section id="about" className="mx-auto max-w-6xl px-4 sm:px-6 pt-4">
        <div className="rounded-lg border border-[#262626] bg-[#121212] p-8 space-y-6">
          <div className="space-y-1">
            <span className="text-xs font-mono text-[#34D399] uppercase tracking-wider">
              About Amar P.
            </span>
            <h3 className="text-2xl font-bold text-[#F5F5F5]">
              Practical Learning & Security Research
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm text-[#A3A3A3] font-sans leading-relaxed">
            <div className="space-y-4">
              <p>
                I am a security researcher and penetration testing student focused on hands-on offensive security, vulnerability assessment, and host hardening.
              </p>
              <p>
                My focus centers on practical attack simulation across real systems: decomposing web application vulnerabilities (SSTI, IDOR, SQLi, command injection), auditing Linux configurations (cron jobs, SUID wrappers, sudo privileges), and mapping vulnerabilities to industry standard frameworks.
              </p>
            </div>
            <div className="space-y-4">
              <p>
                I believe in reproducible research. Every assessment and CTF lab I solve is thoroughly documented with step-by-step terminal syntax, visual evidence, MITRE ATT&CK® mappings, and clear remediation guidance.
              </p>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[#34D399] hover:underline"
                >
                  <span>Learn more about my background & methodology</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
