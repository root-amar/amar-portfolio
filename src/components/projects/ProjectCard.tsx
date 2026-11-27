import Image from "next/image";
import Link from "next/link";
import { Project } from "@/types";
import { ArrowRight, ArrowUpRight } from "lucide-react";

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

interface ProjectCardProps {
  project: Project;
  index?: number;
}

export function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  const isReversed = index % 2 === 1;
  const imageSource = project.screenshot || project.coverImage;

  return (
    <article className="rounded-xl border border-[#262626] bg-[#121212]/60 overflow-hidden hover:border-[#34D399]/40 transition-colors">
      <div
        className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center p-6 sm:p-8 lg:p-10 ${
          isReversed ? "lg:grid-flow-dense" : ""
        }`}
      >
        {/* Authentic Project Image Surface (Consistent height, object-contain, dark background) */}
        <div className={`lg:col-span-7 ${isReversed ? "lg:col-start-6" : ""}`}>
          <div className="relative rounded-lg border border-[#262626] bg-[#0c0c0c] overflow-hidden">
            <div className="relative aspect-[16/10] w-full overflow-hidden flex items-center justify-center">
              <Image
                src={imageSource}
                alt={`${project.title} project image`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 50vw"
                className={`object-contain ${imageSource.endsWith(".svg") ? "p-16" : ""}`}
                priority={index === 0}
              />
            </div>
          </div>
        </div>

        {/* Editorial Text & Metadata */}
        <div
          className={`lg:col-span-5 space-y-4 ${
            isReversed ? "lg:col-start-1 lg:row-start-1" : ""
          }`}
        >
          {/* Eyebrow Platform Tag */}
          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="text-[#34D399] uppercase tracking-wider font-semibold">
              {project.platform}
            </span>
            <span className="text-[#525252]">/</span>
            <span className="text-[#A3A3A3] truncate">{project.subtitle}</span>
          </div>

          {/* Title */}
          <h3 className="text-2xl sm:text-3xl font-bold text-[#F5F5F5] tracking-tight">
            {project.title}
          </h3>

          {/* Description */}
          <p className="text-sm text-[#A3A3A3] font-sans leading-relaxed">
            {project.description}
          </p>

          {/* Quantitative Metrics Bar */}
          <div className="flex flex-wrap gap-4 py-3 border-y border-[#262626] font-mono text-xs">
            {project.stats.map((stat, idx) => (
              <div key={idx} className="space-y-0.5">
                <span className="text-[10px] text-[#737373] uppercase block">
                  {stat.label}
                </span>
                <span className="text-[#F5F5F5] font-semibold">{stat.value}</span>
              </div>
            ))}
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded bg-[#171717] border border-[#262626] px-2 py-0.5 text-[11px] font-mono text-[#A3A3A3]"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Grouped Rooms Preview */}
          {project.rooms && project.rooms.length > 0 && (
            <div className="space-y-2 pt-2 border-t border-[#1f1f1f]">
              <span className="text-[10px] font-mono text-[#737373] uppercase tracking-wider block">
                Completed Rooms ({project.rooms.length})
              </span>
              <div className="flex flex-wrap gap-2">
                {project.rooms.map((room) => (
                  <Link
                    key={room.id}
                    href={`/writeups/${room.slug}`}
                    className="inline-flex items-center gap-1.5 rounded bg-[#171717] border border-[#262626] px-2.5 py-1 text-xs font-mono text-[#F5F5F5] hover:border-[#34D399]/40 hover:text-[#34D399] transition-colors"
                  >
                    <span>{room.title}</span>
                    <span className="text-[#525252]">·</span>
                    <span className="text-[#34D399] text-[11px]">{room.difficulty}</span>
                    <span className="text-[#525252]">·</span>
                    <span className="text-[#A3A3A3] text-[11px]">{room.flags}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Action Links: Relevant Write-up / Labs + Source Repository */}
          <div className="pt-3 flex flex-wrap items-center gap-4 font-mono text-xs">
            {project.links.primaryHref.startsWith("http") ? (
              <a
                href={project.links.primaryHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#34D399] hover:underline font-medium"
              >
                <span>{project.links.primaryText}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ) : (
              <Link
                href={project.links.primaryHref}
                className="inline-flex items-center gap-1.5 text-[#34D399] hover:underline font-medium"
              >
                <span>{project.links.primaryText}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}

            {project.links.secondaryHref &&
              (project.links.secondaryHref.startsWith("http") ? (
                <a
                  href={project.links.secondaryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#A3A3A3] hover:text-[#F5F5F5] transition-colors"
                >
                  <span>{project.links.secondaryText}</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              ) : (
                <Link
                  href={project.links.secondaryHref}
                  className="inline-flex items-center gap-1 text-[#A3A3A3] hover:text-[#F5F5F5] transition-colors"
                >
                  <span>{project.links.secondaryText}</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>
              ))}

            {project.links.repoHref && (
              <a
                href={project.links.repoHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#737373] hover:text-[#F5F5F5] transition-colors"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                <span>{project.platform === "TryHackMe" ? "GitHub Walkthrough" : "Source Repository"}</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            )}

            {project.links.roomHref && (
              <a
                href={project.links.roomHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#A3A3A3] hover:text-[#34D399] transition-colors"
              >
                <span>TryHackMe Room</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
