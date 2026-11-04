import Image from "next/image";
import Link from "next/link";
import { Project } from "@/types";
import { ArrowUpRight, Shield } from "lucide-react";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group flex flex-col justify-between rounded-lg border border-[#303030] bg-[#171717] overflow-hidden transition-all duration-200 hover:border-[#34D399]/40">
      {/* Official Project Logo Area */}
      <div
        className={`relative aspect-[16/9] w-full overflow-hidden border-b border-[#303030] ${project.imageBg || "bg-[#090909]"} flex items-center justify-center p-6`}
        style={{ position: "relative" }}
      >
        <div className="relative w-full h-full max-w-[85%] max-h-[85%]">
          <Image
            src={project.coverImage}
            alt={`${project.title} official logo`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-contain transition-transform duration-200 group-hover:scale-105"
            priority
          />
        </div>

        {/* Platform Badge */}
        <div className="absolute top-3 left-3 z-10 flex items-center gap-1.5 rounded bg-[#090909]/90 border border-[#303030] px-2 py-0.5 text-[11px] font-mono text-[#F5F5F5] backdrop-blur-sm">
          <Shield className="h-3 w-3 text-[#34D399]" />
          <span>{project.platform}</span>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-6 space-y-4">
        <div>
          <span className="text-xs font-mono text-[#34D399] uppercase tracking-wider block">
            {project.subtitle}
          </span>
          <h3 className="text-xl font-bold text-[#F5F5F5] mt-1 group-hover:text-[#34D399] transition-colors">
            {project.title}
          </h3>
        </div>

        <p className="text-sm text-[#A3A3A3] font-sans leading-relaxed line-clamp-3">
          {project.description}
        </p>

        {/* Quantified Lab Metrics */}
        <div className="grid grid-cols-3 gap-2 py-3 border-y border-[#303030] font-mono">
          {project.stats.map((stat, idx) => (
            <div key={idx} className="space-y-0.5">
              <span className="text-[10px] text-[#A3A3A3] block uppercase tracking-wider">
                {stat.label}
              </span>
              <span className="text-xs font-semibold text-[#F5F5F5]">
                {stat.value}
              </span>
            </div>
          ))}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded bg-[#202020] border border-[#303030] px-2 py-0.5 text-[11px] font-mono text-[#A3A3A3]"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Working Actions */}
        <div className="pt-4 mt-auto flex items-center justify-between gap-3 font-mono text-xs">
          <Link
            href={project.links.primaryHref}
            className="inline-flex items-center gap-1 text-[#F5F5F5] hover:text-[#34D399] font-medium transition-colors"
          >
            <span>{project.links.primaryText}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          {project.links.secondaryHref && (
            <Link
              href={project.links.secondaryHref}
              className="text-[#A3A3A3] hover:text-[#F5F5F5] transition-colors"
            >
              {project.links.secondaryText}
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
