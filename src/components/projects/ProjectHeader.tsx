import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface ProjectStat {
  label: string;
  value: string;
}

interface ProjectHeaderProps {
  platform: string;
  title: string;
  subtitle: string;
  description: string;
  status: string;
  statusType?: "completed" | "active" | "prep";
  stats: ProjectStat[];
  repoUrl?: string;
  parentLink?: { label: string; href: string };
}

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

export function ProjectHeader({
  platform,
  title,
  subtitle,
  description,
  status,
  statusType = "completed",
  stats,
  repoUrl,
  parentLink = { label: "Projects", href: "/#projects" },
}: ProjectHeaderProps) {
  const getStatusBadge = () => {
    switch (statusType) {
      case "completed":
        return "border-emerald-500/30 text-emerald-400 bg-emerald-950/20";
      case "active":
        return "border-sky-500/30 text-sky-400 bg-sky-950/20";
      case "prep":
        return "border-amber-500/30 text-amber-400 bg-amber-950/20";
      default:
        return "border-[#262626] text-[#A3A3A3] bg-[#121212]";
    }
  };

  return (
    <div className="space-y-6 border-b border-[#262626] pb-8">
      {/* Breadcrumb Navigation & Action Row */}
      <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
        <div className="flex items-center gap-2 text-[#737373]">
          <Link href="/" className="hover:text-[#F5F5F5] transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href={parentLink.href} className="hover:text-[#F5F5F5] transition-colors">
            {parentLink.label}
          </Link>
          <span>/</span>
          <span className="text-[#34D399] font-medium">{platform}</span>
        </div>

        {repoUrl && (
          <a
            href={repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[#A3A3A3] hover:text-[#F5F5F5] transition-colors"
          >
            <GithubIcon className="h-3.5 w-3.5" />
            <span>Repository</span>
            <ArrowUpRight className="h-3 w-3 text-[#34D399]" />
          </a>
        )}
      </div>

      {/* Title & Platform Identity */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
          <span className={`px-2.5 py-0.5 rounded text-[11px] font-medium border ${getStatusBadge()}`}>
            {status}
          </span>
          <span className="text-[#34D399] font-medium uppercase tracking-wider">
            {platform}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F5F5] font-sans">
          {title}
        </h1>

        <p className="text-sm font-mono text-[#34D399]">
          {subtitle}
        </p>

        <p className="text-sm text-[#A3A3A3] leading-relaxed font-sans max-w-3xl">
          {description}
        </p>
      </div>

      {/* Quick Summary Pill Bar */}
      <div className="flex flex-wrap gap-4 pt-2 font-mono text-xs text-[#A3A3A3]">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex items-center gap-2 rounded bg-[#121212] px-3.5 py-1.5 border border-[#262626]"
          >
            <span className="text-[#F5F5F5] font-semibold">{stat.value}</span>
            <span className="text-[#737373] text-[11px]">{stat.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
