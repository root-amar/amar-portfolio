import Link from "next/link";
import { Shield, FileText } from "lucide-react";
import { LabItem } from "@/types";

interface ProjectLabListProps {
  title?: string;
  subtitle?: string;
  labs: LabItem[];
  emptyMessage?: string;
}

export function ProjectLabList({
  title = "Completed Practical Laboratories & Challenges",
  subtitle = "Verifiable hands-on exercises and challenge walk-throughs.",
  labs,
  emptyMessage = "No documented labs in this workspace yet.",
}: ProjectLabListProps) {
  const getDifficultyBadge = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return "border-emerald-500/30 text-emerald-400 bg-emerald-950/20";
      case "Medium":
        return "border-amber-500/30 text-amber-400 bg-amber-950/20";
      case "Hard":
        return "border-rose-500/30 text-rose-400 bg-rose-950/20";
      default:
        return "border-[#262626] text-[#A3A3A3] bg-[#121212]";
    }
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#262626] pb-3">
        <div className="space-y-1">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#F5F5F5] font-sans">
            {title}
          </h2>
          <p className="text-xs text-[#A3A3A3] font-sans">
            {subtitle}
          </p>
        </div>
        <span className="text-xs font-mono text-[#34D399]">
          {labs.length} Verified Entries
        </span>
      </div>

      {labs.length === 0 ? (
        <div className="rounded-lg border border-[#262626] bg-[#121212] p-8 text-center text-xs font-mono text-[#A3A3A3]">
          {emptyMessage}
        </div>
      ) : (
        <div className="space-y-3 font-mono text-xs">
          {labs.map((lab) => (
            <div
              key={lab.id}
              className="group rounded-lg border border-[#262626] bg-[#121212]/50 hover:bg-[#121212] p-4 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-1.5 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-semibold text-sm text-[#F5F5F5] font-sans group-hover:text-[#34D399] transition-colors">
                    {lab.name}
                  </h3>
                  <span className={`text-[10px] px-2 py-0.5 rounded border ${getDifficultyBadge(lab.difficulty)}`}>
                    {lab.difficulty}
                  </span>
                  <span className="text-[10px] text-[#34D399] px-2 py-0.5 rounded bg-[#090909] border border-[#262626]">
                    {lab.flagsOrPoints}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#737373]">
                  <span>{lab.trackOrCategory}</span>
                  {lab.techniques && lab.techniques.length > 0 && (
                    <>
                      <span>·</span>
                      <span>{lab.techniques.slice(0, 3).join(", ")}</span>
                    </>
                  )}
                </div>
              </div>

              {/* Actions: Walkthrough and Evidence Links */}
              <div className="flex items-center gap-3 pt-2 md:pt-0 border-t md:border-t-0 border-[#1f1f1f]">
                {lab.writeupSlug && (
                  <Link
                    href={`/writeups/${lab.writeupSlug}`}
                    className="inline-flex items-center gap-1.5 text-xs text-[#34D399] hover:underline"
                  >
                    <span>Read Report</span>
                    <FileText className="h-3.5 w-3.5" />
                  </Link>
                )}

                <Link
                  href={`/evidence?search=${encodeURIComponent(lab.writeupSlug || lab.name)}`}
                  className="inline-flex items-center gap-1.5 text-xs text-[#A3A3A3] hover:text-[#F5F5F5] transition-colors"
                >
                  <span>Evidence Vault</span>
                  <Shield className="h-3 w-3 text-[#34D399]" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
