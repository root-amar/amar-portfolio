import Image from "next/image";
import Link from "next/link";
import { Project } from "@/types";
import { ArrowRight, ArrowUpRight } from "lucide-react";

interface ProjectCardProps {
  project: Project;
  index?: number;
}

export function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  const isReversed = index % 2 === 1;

  return (
    <article className="rounded-xl border border-[#262626] bg-[#121212]/80 overflow-hidden hover:border-[#34D399]/40 transition-all duration-300">
      <div
        className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-8 lg:p-10 ${
          isReversed ? "lg:grid-flow-dense" : ""
        }`}
      >
        {/* Authentic Screenshot Frame */}
        <div className={`lg:col-span-7 ${isReversed ? "lg:col-start-6" : ""}`}>
          <div className="relative rounded-lg border border-[#262626] bg-[#090909] overflow-hidden group">
            {/* Subtle Terminal/Window Chrome */}
            <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-[#262626] bg-[#0e0e0e] text-[11px] font-mono text-[#737373]">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#262626]" />
                <span className="h-2 w-2 rounded-full bg-[#262626]" />
                <span className="h-2 w-2 rounded-full bg-[#262626]" />
              </div>
              <span className="truncate max-w-[240px] text-[#A3A3A3]">
                {project.screenshot
                  ? project.screenshot.split("/").pop()
                  : `${project.id}-evidence.png`}
              </span>
              <span className="text-[10px] uppercase text-[#34D399] font-mono">
                verified evidence
              </span>
            </div>

            {/* Real Lab Screenshot */}
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0c0c0c]">
              <Image
                src={project.screenshot || project.coverImage}
                alt={`${project.title} real lab evidence screenshot`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 50vw"
                className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                priority={index === 0}
              />
            </div>
          </div>
        </div>

        {/* Editorial Narrative & Metrics */}
        <div
          className={`lg:col-span-5 space-y-5 ${
            isReversed ? "lg:col-start-1 lg:row-start-1" : ""
          }`}
        >
          {/* Platform Tag & Small Logo */}
          <div className="flex items-center gap-2.5">
            {project.logoImage && (
              <div
                className={`relative h-6 w-6 rounded border border-[#262626] overflow-hidden ${
                  project.imageBg || "bg-[#090909]"
                } flex items-center justify-center p-0.5`}
              >
                <Image
                  src={project.logoImage}
                  alt={`${project.platform} logo`}
                  width={20}
                  height={20}
                  className="object-contain"
                />
              </div>
            )}
            <span className="text-xs font-mono uppercase tracking-wider text-[#34D399] font-medium">
              {project.platform}
            </span>
            <span className="text-xs text-[#525252]">•</span>
            <span className="text-xs font-mono text-[#A3A3A3] truncate">
              {project.subtitle}
            </span>
          </div>

          {/* Project Title */}
          <h3 className="text-2xl sm:text-3xl font-bold text-[#F5F5F5] tracking-tight">
            {project.title}
          </h3>

          {/* Concise Technical Description */}
          <p className="text-sm text-[#A3A3A3] font-sans leading-relaxed">
            {project.description}
          </p>

          {/* Quantified Metrics */}
          <div className="flex flex-wrap gap-4 py-3 border-y border-[#262626] font-mono text-xs">
            {project.stats.map((stat, idx) => (
              <div key={idx} className="space-y-0.5">
                <span className="text-[10px] text-[#737373] uppercase tracking-wider block">
                  {stat.label}
                </span>
                <span className="text-xs font-semibold text-[#F5F5F5]">
                  {stat.value}
                </span>
              </div>
            ))}
          </div>

          {/* Technical Tags */}
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded bg-[#181818] border border-[#262626] px-2.5 py-0.5 text-[11px] font-mono text-[#A3A3A3]"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Working Actions */}
          <div className="pt-2 flex flex-wrap items-center gap-4 font-mono text-xs">
            <Link
              href={project.links.primaryHref}
              className="inline-flex items-center gap-1.5 rounded bg-[#F5F5F5] text-[#090909] px-4 py-2 font-medium hover:bg-[#34D399] transition-colors"
            >
              <span>{project.links.primaryText}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            {project.links.secondaryHref && (
              <Link
                href={project.links.secondaryHref}
                className="inline-flex items-center gap-1 text-[#A3A3A3] hover:text-[#34D399] transition-colors py-2"
              >
                <span>{project.links.secondaryText}</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
