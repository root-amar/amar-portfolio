import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ewptLabs, getEWPTStats } from "@/data/projects/ine-ewpt";
import { ecpptModules, ecpptProjectMeta, ecpptRooms, getECPPTStats } from "@/data/projects/ine-ecppt";
import { allLabs } from "@/data/labs";
import { ArrowLeft, ArrowRight, ExternalLink, Layers, Shield } from "lucide-react";

export const metadata: Metadata = {
  title: "INE Security Tracks — eJPT v2, eWPT & eCPPT — Amar P.",
  description:
    "Unified INE cybersecurity learning tracks overview covering eJPT v2, eWPT, and independent eCPPT preparation.",
};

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

export default function INEOverviewPage() {
  const ejptLabs = allLabs.filter(
    (lab) => lab.platform === "INE" && !lab.id.startsWith("ine-ewpt")
  );
  const ewptStats = getEWPTStats(ewptLabs);
  const ecpptStats = getECPPTStats(ecpptModules, ecpptRooms);

  const tracks = [
    {
      id: "ejpt",
      name: "eJPT v2",
      fullName: "eLearnSecurity Junior Penetration Tester (PTS)",
      status: "Completed",
      accent: "emerald",
      metrics: [
        { label: "Completed Labs", value: `${ejptLabs.length} / ${ejptLabs.length}` },
        { label: "Flags Captured", value: "64 / 64" },
      ],
      description:
        "Completed foundational penetration testing path covering assessment methodologies, network pivoting, Metasploit workflows, host exploitation, and privilege escalation.",
      image: "/image/ejpt-v2-badge.png",
      imageAlt: "eJPT v2 Custom Badge",
      href: "/projects/ine-ejpt",
      cta: "Open eJPT v2 Track",
    },
    {
      id: "ewpt",
      name: "eWPT",
      fullName: "eLearnSecurity Web Application Penetration Tester",
      status: "Active",
      accent: "emerald",
      metrics: [
        { label: "Documented Labs", value: `${ewptStats.completed} Completed` },
        { label: "Curriculum", value: "OWASP & WAPT" },
      ],
      description:
        "Active web application security testing track covering reconnaissance, HTTP analysis, authentication bypass, API verb auditing, and SQL injection.",
      image: "/image/eWPT Cybersecurity Shield Badge.png",
      imageAlt: "eWPT Custom Badge",
      href: "/projects/ine-ewpt",
      cta: "Open eWPT Track",
    },
    {
      id: "ecppt",
      name: "eCPPT",
      fullName: ecpptProjectMeta.fullCertificationName,
      status: "Independent Practice",
      accent: "red",
      metrics: [
        { label: "Modules Scoped", value: `${ecpptStats.totalModules} Modules` },
        { label: "Completed Rooms", value: `${ecpptStats.completedRooms} / ${ecpptStats.totalRooms}` },
      ],
      description:
        ecpptProjectMeta.introduction,
      image: ecpptProjectMeta.logoPath,
      imageAlt: ecpptProjectMeta.logoAlt,
      href: "/projects/ine/ecppt",
      cta: "Open eCPPT Workspace",
    },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 space-y-14">
      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-[#737373]">
        <Link href="/" className="hover:text-[#F5F5F5] transition-colors">
          Home
        </Link>
        <span>/</span>
        <Link href="/#projects" className="hover:text-[#F5F5F5] transition-colors">
          Projects
        </Link>
        <span>/</span>
        <span className="text-[#34D399]">INE</span>
      </nav>

      {/* Header */}
      <header className="space-y-5 border-b border-[#262626] pb-8">
        <div className="flex items-center gap-2 text-xs font-mono text-[#34D399] uppercase tracking-wider">
          <Layers className="h-3.5 w-3.5" />
          <span>INE Learning Ecosystem</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#F5F5F5]">
          INE Penetration Testing Tracks
        </h1>

        <p className="text-sm sm:text-base text-[#A3A3A3] max-w-3xl font-sans leading-relaxed">
          Structured offensive security documentation across eJPT v2, eWPT, and independent eCPPT preparation. Track metrics and completion percentages are maintained independently per track without mixing official lab statistics with personal preparation rooms.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-1 font-mono text-xs">
          <a
            href="https://github.com/root-amar/INE"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded bg-[#F5F5F5] text-[#090909] px-4 py-2 font-medium hover:bg-[#34D399] transition-colors"
          >
            <GithubIcon className="h-3.5 w-3.5" />
            <span>INE GitHub Repository</span>
            <ExternalLink className="h-3 w-3" />
          </a>
          <Link
            href="/labs?platform=INE"
            className="inline-flex items-center gap-1.5 rounded border border-[#262626] bg-[#121212] px-4 py-2 text-[#F5F5F5] hover:border-[#34D399]/40 hover:text-[#34D399] transition-colors"
          >
            <Shield className="h-3.5 w-3.5" />
            <span>Filter Official INE Labs</span>
          </Link>
          <Link
            href="/#projects"
            className="inline-flex items-center gap-1.5 text-[#737373] hover:text-[#F5F5F5] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </Link>
        </div>
      </header>

      {/* Tracks Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {tracks.map((track) => (
          <article
            key={track.id}
            className={`rounded-xl border border-[#262626] bg-[#121212]/60 overflow-hidden flex flex-col justify-between transition-colors ${
              track.accent === "red"
                ? "hover:border-[#EF4444]/40"
                : "hover:border-[#34D399]/40"
            }`}
          >
            <div>
              {/* Custom Shield Frame */}
              <div
                className={`border-b border-[#262626] bg-[#090909] flex items-center justify-center ${
                  track.id === "ecppt" ? "p-1" : "p-5"
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden flex items-center justify-center">
                  <Image
                    src={track.image}
                    alt={track.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-contain"
                  />
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between gap-2 font-mono text-xs">
                  <span className="font-semibold text-[#F5F5F5] uppercase tracking-wider">
                    {track.name}
                  </span>
                  <span
                    className={`rounded px-2 py-0.5 text-[10px] border ${
                      track.accent === "red"
                        ? "border-[#EF4444]/30 bg-[#EF4444]/10 text-[#F87171]"
                        : "border-[#34D399]/30 bg-[#34D399]/10 text-[#34D399]"
                    }`}
                  >
                    {track.status}
                  </span>
                </div>

                <h2 className="text-lg font-bold text-[#F5F5F5] leading-snug">
                  {track.fullName}
                </h2>

                <p className="text-xs text-[#A3A3A3] font-sans leading-relaxed">
                  {track.description}
                </p>

                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#262626] font-mono text-xs">
                  {track.metrics.map((m) => (
                    <div key={m.label}>
                      <span className="text-[10px] text-[#737373] uppercase block">
                        {m.label}
                      </span>
                      <span className="text-[#F5F5F5] font-semibold">{m.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-[#262626] bg-[#0c0c0c]/60 font-mono text-xs">
              <Link
                href={track.href}
                className={`inline-flex items-center gap-1.5 font-medium hover:underline ${
                  track.accent === "red" ? "text-[#F87171]" : "text-[#34D399]"
                }`}
              >
                <span>{track.cta}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
