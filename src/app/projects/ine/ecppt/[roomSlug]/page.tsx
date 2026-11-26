import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ecpptModules,
  ecpptProjectMeta,
  ecpptRooms,
  getECPPTRoomBySlug,
} from "@/data/projects/ine-ecppt";
import { getECPPTRoomMarkdown } from "@/lib/ecppt";
import { renderMarkdown } from "@/lib/markdown";
import { CopyCodeManager } from "@/components/writeups/CopyCodeManager";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Clock,
  FileText,
  Shield,
  Wrench,
} from "lucide-react";

interface RoomPageProps {
  params: Promise<{ roomSlug: string }>;
}

export async function generateStaticParams() {
  return ecpptRooms.map((room) => ({
    roomSlug: room.slug,
  }));
}

export async function generateMetadata({ params }: RoomPageProps): Promise<Metadata> {
  const { roomSlug } = await params;
  const room = getECPPTRoomBySlug(roomSlug);
  if (!room) {
    return { title: "eCPPT Room Not Found — Amar P." };
  }

  return {
    title: `${room.title} — INE eCPPT — Amar P.`,
    description: room.description,
  };
}

export default async function ECPPTRoomDetailPage({ params }: RoomPageProps) {
  const { roomSlug } = await params;
  const room = getECPPTRoomBySlug(roomSlug);

  if (!room) {
    notFound();
  }

  const parentModule = ecpptModules.find((m) => m.id === room.moduleId);
  const rawMarkdown = getECPPTRoomMarkdown(room.markdownFile);
  const renderedHtml = rawMarkdown ? renderMarkdown(rawMarkdown) : null;

  const completedTasks = room.tasks.filter((t) => t.completed).length;

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 space-y-12">
      <CopyCodeManager />

      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#737373]">
        <Link href="/" className="hover:text-[#F5F5F5] transition-colors">
          Home
        </Link>
        <span>/</span>
        <Link href="/projects/ine" className="hover:text-[#F5F5F5] transition-colors">
          INE
        </Link>
        <span>/</span>
        <Link href="/projects/ine/ecppt" className="hover:text-[#F5F5F5] transition-colors">
          eCPPT
        </Link>
        <span>/</span>
        <span className="text-[#F87171] truncate">{room.title}</span>
      </nav>

      {/* Room Header */}
      <header className="border-b border-[#262626] pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="rounded border border-[#EF4444]/30 bg-[#EF4444]/10 px-2.5 py-0.5 text-[#F87171] font-semibold">
                Module {room.moduleNumber}
              </span>
              {parentModule && (
                <>
                  <span className="text-[#525252]">·</span>
                  <span className="text-[#A3A3A3]">{parentModule.title}</span>
                </>
              )}
              <span className="text-[#525252]">·</span>
              <span
                className={`rounded px-2 py-0.5 border text-[11px] ${
                  room.status === "Completed"
                    ? "border-[#34D399]/30 bg-[#34D399]/10 text-[#34D399]"
                    : room.status === "In Progress"
                    ? "border-[#EF4444]/35 bg-[#EF4444]/10 text-[#F87171]"
                    : "border-[#262626] bg-[#171717] text-[#A3A3A3]"
                }`}
              >
                {room.status}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F5F5]">
              {room.title}
            </h1>

            <p className="text-sm sm:text-base text-[#A3A3A3] font-sans leading-relaxed max-w-3xl">
              {room.description}
            </p>

            {/* Metadata Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 font-mono text-xs">
              <div className="rounded border border-[#262626] bg-[#121212] p-3">
                <span className="text-[10px] text-[#737373] uppercase block">Difficulty</span>
                <span className="text-[#F5F5F5] font-semibold">{room.difficulty}</span>
              </div>
              <div className="rounded border border-[#262626] bg-[#121212] p-3">
                <span className="text-[10px] text-[#737373] uppercase block">Environment</span>
                <span className="text-[#F5F5F5] font-semibold truncate block">{room.environment}</span>
              </div>
              <div className="rounded border border-[#262626] bg-[#121212] p-3">
                <span className="text-[10px] text-[#737373] uppercase block">Tasks</span>
                <span className="text-[#F5F5F5] font-semibold">
                  {completedTasks} / {room.tasks.length}
                </span>
              </div>
              <div className="rounded border border-[#262626] bg-[#121212] p-3">
                <span className="text-[10px] text-[#737373] uppercase block">Updated</span>
                <span className="text-[#A3A3A3]">
                  {room.completedAt || room.updatedAt || "Pending"}
                </span>
              </div>
            </div>
          </div>

          {/* Custom eCPPT Badge */}
          <div className="lg:col-span-5">
            <div className="rounded-lg border border-[#262626] bg-[#090909] p-1 flex items-center justify-center overflow-hidden">
              <div className="relative aspect-[16/10] w-full overflow-hidden flex items-center justify-center">
                <Image
                  src={ecpptProjectMeta.logoPath}
                  alt={ecpptProjectMeta.logoAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 440px"
                  className="object-contain"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Primary Room Column */}
        <div className="lg:col-span-8 space-y-12 min-w-0">
          {/* 1. Scenario & Objectives */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-[#F5F5F5] border-b border-[#262626] pb-2">
              Scenario &amp; Learning Objectives
            </h2>
            <p className="text-sm text-[#A3A3A3] font-sans leading-relaxed">
              {room.scenario}
            </p>
            <ul className="space-y-2 text-sm text-[#A3A3A3] font-sans">
              {room.learningObjectives.map((obj) => (
                <li key={obj} className="flex items-start gap-2.5">
                  <Shield className="h-4 w-4 text-[#F87171] shrink-0 mt-0.5" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 2. Tasks */}
          <section className="space-y-4">
            <div className="flex items-center justify-between border-b border-[#262626] pb-2">
              <h2 className="text-xl font-bold text-[#F5F5F5]">Room Tasks</h2>
              <span className="text-xs font-mono text-[#737373]">
                {completedTasks} / {room.tasks.length} Completed
              </span>
            </div>
            <div className="space-y-3">
              {room.tasks.map((task, idx) => (
                <div
                  key={task.id}
                  className="rounded-lg border border-[#262626] bg-[#121212]/60 p-4 flex items-start gap-3"
                >
                  {task.completed ? (
                    <CheckCircle2 className="h-4 w-4 text-[#34D399] shrink-0 mt-0.5" />
                  ) : (
                    <Circle className="h-4 w-4 text-[#737373] shrink-0 mt-0.5" />
                  )}
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 font-mono text-xs text-[#737373]">
                      <span>Task {String(idx + 1).padStart(2, "0")}</span>
                      <span>·</span>
                      <span>{task.completed ? "Completed" : "Pending"}</span>
                    </div>
                    <h3 className="text-sm font-semibold text-[#F5F5F5]">{task.title}</h3>
                    <p className="text-xs text-[#A3A3A3] font-sans leading-relaxed">
                      {task.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 3. Markdown Walkthrough / Technical Notes */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-[#F5F5F5] border-b border-[#262626] pb-2">
              Walkthrough &amp; Execution Notes
            </h2>
            {renderedHtml ? (
              <div
                className="prose prose-invert max-w-none font-sans text-sm text-[#CCCCCC] leading-relaxed
                  [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-[#F5F5F5] [&_h2]:mt-8 [&_h2]:mb-3 [&_h2]:pb-2 [&_h2]:border-b [&_h2]:border-[#262626]
                  [&_h3]:text-base [&_h3]:font-semibold [&_h3]:text-[#F5F5F5] [&_h3]:mt-6 [&_h3]:mb-2
                  [&_p]:my-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5 [&_blockquote]:border-l-2 [&_blockquote]:border-[#EF4444]/60 [&_blockquote]:pl-4 [&_blockquote]:text-[#A3A3A3]
                  [&_code]:font-mono [&_code]:text-xs [&_code]:bg-[#171717] [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:text-[#F87171]"
                dangerouslySetInnerHTML={{ __html: renderedHtml }}
              />
            ) : room.walkthroughSlug ? (
              <div className="rounded-lg border border-[#262626] bg-[#121212]/60 p-5 flex items-center justify-between gap-4">
                <div className="space-y-1">
                  <h3 className="text-sm font-semibold text-[#F5F5F5]">
                    Linked Walkthrough Available
                  </h3>
                  <p className="text-xs text-[#A3A3A3] font-sans">
                    Full terminal documentation and screenshots are maintained in the Write-ups archive.
                  </p>
                </div>
                <Link
                  href={`/writeups/${room.walkthroughSlug}`}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[#F87171] hover:underline shrink-0"
                >
                  <span>Open Walkthrough</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ) : (
              <div className="rounded-lg border border-dashed border-[#262626] bg-[#121212]/30 p-6 space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono text-[#737373]">
                  <Clock className="h-3.5 w-3.5" />
                  <span>Awaiting Execution Documentation</span>
                </div>
                <p className="text-xs text-[#A3A3A3] font-sans leading-relaxed">
                  No walkthrough markdown has been published for this planned room yet. When completed, add a Markdown document in <code className="text-[#F5F5F5] font-mono">content/ecppt/</code> and reference it via <code className="text-[#F5F5F5] font-mono">markdownFile</code>.
                </p>
              </div>
            )}
          </section>

          {/* 4. Personal Notes */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-[#F5F5F5] border-b border-[#262626] pb-2">
              Personal Study Notes
            </h2>
            {room.notes.length === 0 ? (
              <p className="text-xs font-mono text-[#737373]">
                No lab-specific personal notes recorded yet. Refer to the connected Knowledge Base topics in the sidebar.
              </p>
            ) : (
              <ul className="space-y-2 text-sm text-[#A3A3A3] font-sans list-disc pl-5">
                {room.notes.map((note, i) => (
                  <li key={i}>{note}</li>
                ))}
              </ul>
            )}
          </section>

          {/* 5. Evidence */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-[#F5F5F5] border-b border-[#262626] pb-2">
              Screenshots &amp; Evidence
            </h2>
            {room.evidence.length === 0 ? (
              <div className="rounded-lg border border-dashed border-[#262626] bg-[#121212]/30 p-6 text-xs font-mono text-[#737373]">
                No evidence screenshots attached yet (room status: {room.status}).
              </div>
            ) : (
              <div className="space-y-6">
                {room.evidence.map((item) => (
                  <figure key={item.id} className="space-y-2 rounded-lg border border-[#262626] bg-[#0c0c0c] p-3">
                    <div className="relative aspect-video w-full overflow-hidden flex items-center justify-center">
                      <Image
                        src={item.imagePath}
                        alt={item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 720px"
                        className="object-contain"
                      />
                    </div>
                    <figcaption className="text-xs font-mono text-[#A3A3A3] text-center">
                      {item.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            )}
          </section>

          {/* 6. Remediation */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-[#F5F5F5] border-b border-[#262626] pb-2">
              Defensive Remediation
            </h2>
            <ul className="space-y-2 text-sm text-[#A3A3A3] font-sans">
              {room.remediation.map((item, i) => (
                <li
                  key={i}
                  className="rounded border border-[#262626] bg-[#121212]/50 p-3 text-xs sm:text-sm leading-relaxed"
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Sidebar: Tools, Resources, Connected Notes & Write-ups */}
        <aside className="lg:col-span-4 space-y-6">
          {/* Tools Used */}
          <div className="rounded-lg border border-[#262626] bg-[#121212]/60 p-5 space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#F5F5F5]">
              <Wrench className="h-3.5 w-3.5 text-[#F87171]" />
              <span>Documented Tools</span>
            </div>
            {room.toolsUsed.length === 0 ? (
              <p className="text-xs font-mono text-[#737373]">
                Tools will be listed once executed and verified in this room.
              </p>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {room.toolsUsed.map((tool) => (
                  <span
                    key={tool}
                    className="rounded border border-[#262626] bg-[#0c0c0c] px-2.5 py-1 text-xs font-mono text-[#F5F5F5]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Learning Resources */}
          <div className="rounded-lg border border-[#262626] bg-[#121212]/60 p-5 space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#F5F5F5]">
              Learning Resources
            </h3>
            <div className="space-y-2">
              {room.resources.map((res) => {
                const isExternal = res.href.startsWith("http");
                return isExternal ? (
                  <a
                    key={res.href + res.label}
                    href={res.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded border border-[#262626] bg-[#0c0c0c] px-3 py-2 text-xs font-mono text-[#A3A3A3] hover:text-[#F5F5F5] hover:border-[#EF4444]/40 transition-colors"
                  >
                    <span className="truncate">{res.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                  </a>
                ) : (
                  <Link
                    key={res.href + res.label}
                    href={res.href}
                    className="flex items-center justify-between rounded border border-[#262626] bg-[#0c0c0c] px-3 py-2 text-xs font-mono text-[#A3A3A3] hover:text-[#F5F5F5] hover:border-[#EF4444]/40 transition-colors"
                  >
                    <span className="truncate">{res.label}</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Connected Knowledge Base Notes */}
          <div className="rounded-lg border border-[#262626] bg-[#121212]/60 p-5 space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#F5F5F5]">
              <BookOpen className="h-3.5 w-3.5 text-[#F87171]" />
              <span>Related Knowledge Notes</span>
            </div>
            <div className="space-y-2">
              {room.relatedNotes.map((note) => (
                <Link
                  key={note.label}
                  href={note.href}
                  className="block rounded border border-[#262626] bg-[#0c0c0c] p-3 space-y-1 hover:border-[#EF4444]/40 transition-colors"
                >
                  <span className="text-xs font-mono text-[#F5F5F5] font-medium block">
                    {note.label}
                  </span>
                  {note.note && (
                    <span className="text-[11px] font-sans text-[#737373] block">
                      {note.note}
                    </span>
                  )}
                </Link>
              ))}
            </div>
          </div>

          {/* Related Write-ups */}
          <div className="rounded-lg border border-[#262626] bg-[#121212]/60 p-5 space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#F5F5F5]">
              <FileText className="h-3.5 w-3.5 text-[#34D399]" />
              <span>Related Write-ups</span>
            </div>
            <div className="space-y-2">
              {room.relatedWriteups.map((w) => (
                <Link
                  key={w.href}
                  href={w.href}
                  className="block rounded border border-[#262626] bg-[#0c0c0c] p-3 space-y-1 hover:border-[#34D399]/40 transition-colors"
                >
                  <span className="text-xs font-mono text-[#34D399] font-medium block">
                    {w.label}
                  </span>
                  {w.note && (
                    <span className="text-[11px] font-sans text-[#737373] block">
                      {w.note}
                    </span>
                  )}
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* Back Navigation */}
      <footer className="border-t border-[#262626] pt-6 flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-[#737373]">
        <Link
          href="/projects/ine/ecppt"
          className="inline-flex items-center gap-1.5 hover:text-[#F5F5F5] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to eCPPT Modules</span>
        </Link>
        <Link
          href="/projects/ine"
          className="hover:text-[#F5F5F5] transition-colors"
        >
          INE Tracks Overview
        </Link>
      </footer>
    </div>
  );
}
