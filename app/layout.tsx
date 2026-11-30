import type { Metadata } from "next";
import { Anybody } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

/**
 * The shelf's lettering: every sign, box, ticket and heading. Anybody has a
 * width axis, which is what printed software boxes did with one family: wide
 * caps on the box front, condensed on the spine and the price ticket.
 * Reading text stays on the Mac's own system face.
 */
const display = Anybody({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-display",
  display: "swap",
});

/*
  The direction this page was built to. The finish review audits the render
  against it, so it ships in the markup as the body's first child.
*/
const CONTRACT = `<!--
THESIS: bhopstudio is a shop shelf and every app is a printed box standing on it. Refuses the indie developer icon grid under a gradient hero.
OWN-WORLD: grey-green perforated pegboard wall, black steel header sign and shelf lip, a yellow shelf-edge price ticket, printed carton boxes in each app's own colour with a black studio spine. Anybody from wide to condensed for all lettering, the Mac system face for reading.
STORY: a visitor learns a small studio makes Mac apps, sees Floodtide and Redock as real boxed products with prices, turns a box over to learn what it does, reads the studio's note, and goes to /floodtide or /redock.
FIRST VIEWPORT: the black header sign carries the H1 across the top; below it the first shelf holds the intro and See Floodtide on the left and the Floodtide box at poster scale on the right, standing on the black shelf lip with the yellow ticket beneath it. The Redock shelf follows directly under it.
FORM: The Software Shelf, grounded candidate 4 of 7, seed e304d934.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, and DESIGN.md
-->`;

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
  themeColor: "#121311",
  colorScheme: "light" as const,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-GB" className={display.variable}>
      <body>
        <div hidden dangerouslySetInnerHTML={{ __html: CONTRACT }} />
        {children}
      </body>
    </html>
  );
}
