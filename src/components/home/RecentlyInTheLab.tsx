import Link from "next/link";
import { LabActivity, ActivityPlatform, ActivityType } from "@/types";
import { getRecentActivities, getAllActivities } from "@/lib/activity";
import {
  ArrowRight,
  ArrowUpRight,
  FileText,
  Shield,
  Target,
  FileCode,
  FlaskConical,
  Layers,
} from "lucide-react";

interface RecentlyInTheLabProps {
  activities?: LabActivity[];
  limit?: number;
}

export function RecentlyInTheLab({
  activities,
  limit = 6,
}: RecentlyInTheLabProps) {
  const displayActivities = activities || getRecentActivities(limit);
  const totalActivitiesCount = getAllActivities().length;

  const getPlatformBadge = (platform: ActivityPlatform) => {
    switch (platform) {
      case "INE":
        return "border-emerald-500/30 text-emerald-400 bg-emerald-950/20";
      case "TryHackMe":
        return "border-sky-500/30 text-sky-400 bg-sky-950/20";
      case "Pentest Garage":
        return "border-amber-500/30 text-amber-400 bg-amber-950/20";
      case "Independent Research":
        return "border-purple-500/30 text-purple-400 bg-purple-950/20";
      default:
        return "border-[#262626] text-[#A3A3A3] bg-[#121212]";
    }
  };

  const getActivityTypeIcon = (type: ActivityType) => {
    switch (type) {
      case "walkthrough_published":
        return <FileText className="h-3 w-3 text-sky-400 shrink-0" />;
      case "lab_completed":
        return <Shield className="h-3 w-3 text-emerald-400 shrink-0" />;
      case "challenge_completed":
        return <Target className="h-3 w-3 text-amber-400 shrink-0" />;
      case "evidence_added":
        return <FileCode className="h-3 w-3 text-[#34D399] shrink-0" />;
      case "research_published":
        return <FlaskConical className="h-3 w-3 text-purple-400 shrink-0" />;
      case "track_updated":
        return <Layers className="h-3 w-3 text-neutral-400 shrink-0" />;
    }
  };

  const getActivityTypeLabel = (type: ActivityType) => {
    switch (type) {
      case "walkthrough_published":
        return "Walkthrough";
      case "lab_completed":
        return "Lab Completed";
      case "challenge_completed":
        return "Challenge Solved";
      case "evidence_added":
        return "Evidence Indexed";
      case "research_published":
        return "Research Published";
      case "track_updated":
        return "Track Updated";
    }
  };

  return (
    <section id="recent-activity" className="mx-auto max-w-6xl px-4 sm:px-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#262626] pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#34D399] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#34D399]"></span>
            </span>
            <span className="text-xs font-mono text-[#34D399] uppercase tracking-wider">
              Operational Feed
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F5F5F5] font-sans">
            Recently in the Lab
          </h2>
          <p className="text-xs text-[#A3A3A3] font-sans">
            A live record of my cybersecurity learning, technical investigations and practical work.
          </p>
        </div>

        <Link
          href="/activity"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-[#A3A3A3] hover:text-[#34D399] transition-colors shrink-0"
        >
          <span>View all activity ({totalActivitiesCount})</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Activity Timeline List */}
      <div className="divide-y divide-[#262626] border-y border-[#262626]">
        {displayActivities.map((act) => {
          const targetUrl = act.actionUrl || act.projectUrl;

          return (
            <div
              key={act.id}
              className="group flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-6 py-4 px-2 sm:px-3 rounded-lg hover:bg-[#121212]/60 transition-colors"
            >
              {/* Date & Metadata */}
              <div className="flex items-center sm:flex-col sm:items-start gap-2 sm:gap-1.5 sm:w-32 shrink-0 font-mono text-xs">
                <span className="text-xs font-semibold text-[#F5F5F5]">
                  {act.displayDate}
                </span>
                <span
                  className={`rounded px-1.5 py-0.5 text-[10px] border uppercase tracking-wider font-medium ${getPlatformBadge(
                    act.platform
                  )}`}
                >
                  {act.platform}
                </span>
              </div>

              {/* Main Activity Narrative */}
              <div className="space-y-1 flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#737373]">
                    {getActivityTypeIcon(act.type)}
                    <span>{getActivityTypeLabel(act.type)}</span>
                  </span>
                  {act.metadata?.difficulty && (
                    <>
                      <span className="text-[#333]">·</span>
                      <span className="text-[10px] font-mono text-[#A3A3A3]">
                        {act.metadata.difficulty}
                      </span>
                    </>
                  )}
                  {act.metadata?.flagsOrPoints && (
                    <>
                      <span className="text-[#333]">·</span>
                      <span className="text-[10px] font-mono text-[#34D399]">
                        {act.metadata.flagsOrPoints}
                      </span>
                    </>
                  )}
                </div>

                <Link
                  href={targetUrl}
                  className="block font-semibold text-sm sm:text-base text-[#F5F5F5] group-hover:text-[#34D399] transition-colors leading-snug"
                >
                  {act.title}
                </Link>

                <p className="text-xs text-[#A3A3A3] font-sans leading-relaxed line-clamp-2">
                  {act.description}
                </p>
              </div>

              {/* Action Button */}
              <div className="shrink-0 pt-1 sm:self-center">
                <Link
                  href={targetUrl}
                  className="inline-flex items-center gap-1 text-xs font-mono text-[#737373] group-hover:text-[#34D399] transition-colors hover:underline"
                >
                  <span>{act.actionLabel || "View Details"}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
