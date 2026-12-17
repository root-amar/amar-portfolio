import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import {
  AUTHOR_NAME,
  AUTHOR_TITLE,
  SITE_DESCRIPTION,
  SITE_TITLE,
  SITE_URL,
} from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  authors: [{ name: AUTHOR_NAME, url: SITE_URL }],
  creator: AUTHOR_NAME,
  keywords: [
    "Amar P.",
    "root-amar",
    "0XAMAR",
    "Penetration Tester",
    "Security Researcher",
    "INE eJPT",
    "INE eWPT",
    "INE eCPPT",
    "TryHackMe Walkthroughs",
    "Pentest Garage",
    "Attack Path Visualizer",
    "Cybersecurity Portfolio",
  ],
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_TITLE,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: AUTHOR_NAME,
  alternateName: ["root-amar", "0XAMAR"],
  jobTitle: AUTHOR_TITLE,
  url: SITE_URL,
  sameAs: [
    "https://github.com/root-amar",
    "https://github.com/root-amar/INE",
    "https://github.com/root-amar/tryhackme-walkthroughs",
    "https://github.com/root-amar/pentest-garage-walkthroughs",
    "https://github.com/root-amar/attack-path-visualizer",
    "https://github.com/root-amar/amar-portfolio",
  ],
  knowsAbout: [
    "Penetration Testing",
    "Web Application Security",
    "Linux Privilege Escalation",
    "Network Enumeration & Pivoting",
    "MITRE ATT&CK",
    "CVSS v3.1",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_TITLE,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  author: {
    "@type": "Person",
    name: AUTHOR_NAME,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased dark">
      <body className="min-h-full flex flex-col bg-[#090909] text-[#F5F5F5] font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
