import type { Metadata } from "next";
import { Archivo, JetBrains_Mono } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

/** Reading and headline face. A sturdy grotesque, tight at display sizes. */
const sans = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

/** The wordmark face. Every label, key, number and status. */
const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.meta.title,
  description: site.meta.description,
  openGraph: {
    title: site.meta.title,
    description: site.meta.description,
    url: site.url,
    siteName: site.name,
    type: "website",
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: site.meta.title,
    description: site.meta.description,
  },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  /*
    Proof of domain control for the Ironclad zone at /ironclad. The check reads
    the server-rendered <head> of the bare origin, so this belongs in the root
    layout's metadata rather than anywhere under the zone's own prefix.
  */
  other: {
    "vibecoded-verification": "8d255fc3a81eb53967d5e6cb60651ae2fe3b",
  },
};

export const viewport = {
  themeColor: "#0e0d0a",
  colorScheme: "dark" as const,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-GB" className={`${sans.variable} ${mono.variable}`}>
      <head>
        {/*
          Mark that JS is running BEFORE first paint. The scroll-reveal styles
          are scoped to `.js`, so if this never runs the content simply stays
          visible instead of being hidden by opacity:0 with nothing to reveal it.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add('js')`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
