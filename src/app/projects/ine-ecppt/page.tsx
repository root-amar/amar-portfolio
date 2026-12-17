import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "INE — eCPPT Penetration Testing Workspace — Amar P.",
  description:
    "Independent practical learning and documentation space aligned with eLearnSecurity Certified Professional Penetration Tester (eCPPT) preparation, including PowerShell for Pentesters, Client-Side Attacks, and Web App Penetration Testing.",
  path: "/projects/ine-ecppt",
});

export { default } from "@/app/projects/ine/ecppt/page";
