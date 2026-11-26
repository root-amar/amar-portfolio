interface MethodologyPhase {
  title: string;
  count?: string;
  description: string;
  techniques?: string[];
  tools?: string[];
}

interface ProjectMethodologyProps {
  title?: string;
  subtitle?: string;
  phases: MethodologyPhase[];
  toolsUsed?: string[];
}

export function ProjectMethodology({
  title = "Technical Methodology & Focus Domains",
  subtitle = "Applied offensive workflows and engineering assessment phases.",
  phases,
  toolsUsed,
}: ProjectMethodologyProps) {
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
        {phases.map((phase) => (
          <div
            key={phase.title}
            className="rounded-lg border border-[#262626] bg-[#121212]/50 p-5 space-y-3 flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-[#F5F5F5] font-sans">
                  {phase.title}
                </h3>
                {phase.count && (
                  <span className="text-[11px] font-mono text-[#34D399] px-2 py-0.5 rounded bg-[#181818] border border-[#262626]">
                    {phase.count}
                  </span>
                )}
              </div>

              <p className="text-xs text-[#A3A3A3] font-sans leading-relaxed">
                {phase.description}
              </p>
            </div>

            {phase.techniques && phase.techniques.length > 0 && (
              <div className="pt-2 border-t border-[#1f1f1f] space-y-1.5">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#737373] block">
                  Core Techniques:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {phase.techniques.map((tech) => (
                    <span
                      key={tech}
                      className="rounded bg-[#090909] px-2 py-0.5 text-[10px] font-mono text-[#A3A3A3] border border-[#262626]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {toolsUsed && toolsUsed.length > 0 && (
        <div className="rounded-lg border border-[#262626] bg-[#0c0c0c] p-4 space-y-2">
          <span className="text-xs font-mono uppercase tracking-wider text-[#A3A3A3] block">
            Offensive Toolchain Utilized in this Workspace:
          </span>
          <div className="flex flex-wrap gap-2">
            {toolsUsed.map((tool) => (
              <span
                key={tool}
                className="rounded bg-[#181818] px-2.5 py-1 text-xs font-mono text-[#F5F5F5] border border-[#262626]"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
