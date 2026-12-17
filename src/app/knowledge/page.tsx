import { KnowledgeView } from "@/components/knowledge/KnowledgeView";
import { knowledgeItems } from "@/data/knowledge";
import { BookOpen } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Knowledge Base — Amar P.",
  description:
    "Technical reference, practical checklists, and offensive security runbooks covering web exploitation, Linux privilege escalation, and network enumeration by Amar P.",
  path: "/knowledge",
});

export default function KnowledgePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 space-y-10">
      {/* Header */}
      <div className="space-y-3 border-b border-[#262626] pb-6">
        <div className="flex items-center gap-2 text-xs font-mono text-[#34D399] uppercase tracking-wider">
          <BookOpen className="h-3.5 w-3.5" />
          <span>Security Principles & Reference</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F5F5]">
          Knowledge Base
        </h1>
        <p className="text-sm text-[#A3A3A3] max-w-2xl font-sans leading-relaxed">
          Structured reference notes and practical checklists across 8 ethical hacking domains. Starter entries reflect verified lab experience, with active research placeholders clearly designated.
        </p>
      </div>

      {/* Main Knowledge Component */}
      <KnowledgeView items={knowledgeItems} />
    </div>
  );
}

