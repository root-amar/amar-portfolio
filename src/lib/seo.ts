import type { Metadata } from "next";

export const SITE_URL = "https://root-amar.vercel.app";
export const AUTHOR_NAME = "Amar P.";
export const AUTHOR_TITLE = "Penetration Tester & Security Researcher";
export const SITE_TITLE = `${AUTHOR_NAME} — ${AUTHOR_TITLE}`;
export const SITE_DESCRIPTION =
  "Cybersecurity portfolio of Amar P. (root-amar / 0XAMAR): penetration testing labs (INE eJPT, eWPT, eCPPT, TryHackMe, Pentest Garage), Attack Path Visualizer, and reproducible security research.";

interface BuildMetadataOptions {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  keywords?: string[];
}

export function buildPageMetadata({
  title,
  description,
  path,
  type = "website",
  keywords,
}: BuildMetadataOptions): Metadata {
  const canonicalUrl = path === "/" ? SITE_URL : `${SITE_URL}${path}`;

  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SITE_TITLE,
      type,
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
