import Image from "next/image";
import Link from "next/link";
import { EvidenceItem } from "@/types";
import { Shield, ArrowRight, FileCode } from "lucide-react";

interface ProjectEvidenceGalleryProps {
  platformName: string;
  evidenceItems: EvidenceItem[];
  allEvidenceSearchHref?: string;
}

export function ProjectEvidenceGallery({
  platformName,
  evidenceItems,
  allEvidenceSearchHref,
}: ProjectEvidenceGalleryProps) {
  if (!evidenceItems || evidenceItems.length === 0) {
    return null;
  }

  const searchHref = allEvidenceSearchHref || `/evidence?platform=${encodeURIComponent(platformName)}`;

  return (
    <section className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#262626] pb-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono text-[#34D399]">
            <Shield className="h-3.5 w-3.5" />
            <span className="uppercase tracking-wider">Verified Artifacts &amp; Telemetry</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#F5F5F5] font-sans">
            Technical Evidence Repository ({evidenceItems.length})
          </h2>
        </div>

        <Link
          href={searchHref}
          className="inline-flex items-center gap-1.5 text-xs font-mono text-[#34D399] hover:underline"
        >
          <span>Explore all {evidenceItems.length} artifacts in Evidence Vault</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {evidenceItems.slice(0, 6).map((item) => (
          <Link
            key={item.id}
            href={`/evidence/${item.id}`}
            className="group rounded-lg border border-[#262626] bg-[#121212] overflow-hidden hover:border-[#34D399]/40 transition-colors flex flex-col justify-between"
          >
            <div className="relative aspect-video w-full bg-[#090909] overflow-hidden">
              {item.isTextArtifact ? (
                <div className="h-full w-full p-2 flex flex-col justify-center items-center font-mono text-[9px] text-[#34D399] bg-[#0c0c0c]">
                  <FileCode className="h-4 w-4 mb-1" />
                  <span>TERMINAL LOG</span>
                </div>
              ) : (
                <Image
                  src={item.filePath}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 200px"
                  className="object-contain p-1 group-hover:scale-105 transition-transform"
                />
              )}
            </div>

            <div className="p-2 space-y-1">
              <span className="text-[9px] font-mono text-[#34D399] block truncate">
                {item.evidenceType}
              </span>
              <p className="text-[10px] font-mono text-[#A3A3A3] group-hover:text-[#F5F5F5] line-clamp-1">
                {item.title}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
