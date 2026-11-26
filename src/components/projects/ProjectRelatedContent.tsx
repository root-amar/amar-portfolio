import Link from "next/link";
import { BookOpen, FileText, FlaskConical, ArrowRight } from "lucide-react";

interface RelatedLink {
  title: string;
  category: string;
  href: string;
  type: "knowledge" | "writeup" | "research";
}

interface ProjectRelatedContentProps {
  title?: string;
  links: RelatedLink[];
}

export function ProjectRelatedContent({
  title = "Related Security Research & Knowledge Notes",
  links,
}: ProjectRelatedContentProps) {
  if (!links || links.length === 0) return null;

  const getTypeIcon = (type: "knowledge" | "writeup" | "research") => {
    switch (type) {
      case "knowledge":
        return <BookOpen className="h-3.5 w-3.5 text-[#34D399]" />;
      case "writeup":
        return <FileText className="h-3.5 w-3.5 text-sky-400" />;
      case "research":
        return <FlaskConical className="h-3.5 w-3.5 text-amber-400" />;
    }
  };

  return (
    <section className="space-y-6">
      <div className="space-y-1 border-b border-[#262626] pb-3">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#F5F5F5] font-sans">
          {title}
        </h2>
        <p className="text-xs text-[#A3A3A3] font-sans">
          Cross-cutting references connecting practical lab findings with foundational theory and active research.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {links.map((link) => (
          <Link
            key={link.href + link.title}
            href={link.href}
            className="group rounded-lg border border-[#262626] bg-[#121212]/50 hover:bg-[#121212] p-4 transition-colors space-y-2 flex flex-col justify-between hover:border-[#34D399]/40"
          >
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs font-mono text-[#737373]">
                <div className="flex items-center gap-1.5">
                  {getTypeIcon(link.type)}
                  <span className="uppercase text-[10px] text-[#A3A3A3]">{link.category}</span>
                </div>
                <ArrowRight className="h-3 w-3 text-[#34D399] opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
              </div>

              <h4 className="text-xs font-semibold text-[#F5F5F5] font-sans group-hover:text-[#34D399] transition-colors leading-snug">
                {link.title}
              </h4>
            </div>

            <span className="text-[10px] font-mono text-[#34D399] pt-2 border-t border-[#1f1f1f]">
              Open Documentation &rarr;
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
