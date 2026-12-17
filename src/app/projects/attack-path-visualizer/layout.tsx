import type { Metadata } from "next";
import { AUTHOR_NAME, SITE_URL, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Attack Path Visualizer by 0XAMAR — Amar P.",
  description:
    "Client-side Nmap XML (-oX) network topology visualization, evidence-based attack-surface analysis, findings management, and reporting tool built by Amar P. (0XAMAR).",
  path: "/projects/attack-path-visualizer",
  keywords: [
    "Attack Path Visualizer",
    "Nmap XML visualizer",
    "attack surface analysis",
    "React Flow cybersecurity",
    "0XAMAR",
    "Amar P.",
  ],
});

const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Attack Path Visualizer",
  applicationCategory: "SecurityApplication",
  operatingSystem: "Web Browser",
  url: "https://attack-path-visualizer-steel.vercel.app/",
  sameAs: "https://github.com/root-amar/attack-path-visualizer",
  description:
    "A client-side network discovery and attack surface analysis application that transforms Nmap XML scan results into interactive network visualizations and evidence-based security assessments.",
  author: {
    "@type": "Person",
    name: AUTHOR_NAME,
    alternateName: ["0XAMAR", "root-amar"],
    url: SITE_URL,
  },
  license: "https://opensource.org/licenses/MIT",
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Projects", item: `${SITE_URL}/#projects` },
    {
      "@type": "ListItem",
      position: 3,
      name: "Attack Path Visualizer",
      item: `${SITE_URL}/projects/attack-path-visualizer`,
    },
  ],
};

export default function AttackPathVisualizerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {children}
    </>
  );
}
