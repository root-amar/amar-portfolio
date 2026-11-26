import { CheckCircle2, Circle, Clock } from "lucide-react";

interface ObjectiveItem {
  title: string;
  status: "Completed" | "Active" | "Planned";
  description: string;
}

interface ProjectObjectivesProps {
  title?: string;
  subtitle?: string;
  objectives: ObjectiveItem[];
}

export function ProjectObjectives({
  title = "Curriculum Objectives & Milestone Progress",
  subtitle = "Structured competency mapping across foundational and advanced operational skills.",
  objectives,
}: ProjectObjectivesProps) {
  const getStatusIcon = (status: "Completed" | "Active" | "Planned") => {
    switch (status) {
      case "Completed":
        return <CheckCircle2 className="h-4 w-4 text-[#34D399] shrink-0" />;
      case "Active":
        return <Clock className="h-4 w-4 text-sky-400 shrink-0 animate-pulse" />;
      case "Planned":
        return <Circle className="h-4 w-4 text-[#525252] shrink-0" />;
    }
  };

  const getBadgeStyle = (status: "Completed" | "Active" | "Planned") => {
    switch (status) {
      case "Completed":
        return "border-emerald-500/30 text-emerald-400 bg-emerald-950/20";
      case "Active":
        return "border-sky-500/30 text-sky-400 bg-sky-950/20";
      case "Planned":
        return "border-neutral-500/30 text-neutral-400 bg-neutral-900/40";
    }
  };

  return (
    <section className="space-y-6">
      <div className="space-y-1 border-b border-[#262626] pb-3">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#F5F5F5] font-sans">
          {title}
        </h2>
        <p className="text-xs text-[#A3A3A3] font-sans">
          {subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {objectives.map((obj) => (
          <div
            key={obj.title}
            className="rounded-lg border border-[#262626] bg-[#121212]/40 p-4 space-y-2"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {getStatusIcon(obj.status)}
                <h3 className="text-xs font-semibold text-[#F5F5F5] font-sans">
                  {obj.title}
                </h3>
              </div>
              <span className={`px-2 py-0.5 rounded text-[10px] font-mono border ${getBadgeStyle(obj.status)}`}>
                {obj.status}
              </span>
            </div>

            <p className="text-xs text-[#A3A3A3] font-sans leading-relaxed pl-6">
              {obj.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
