import type { MetadataRoute } from "next";
import { site } from "@/content/site";

/**
 * Sitemap for bhopstudio.com itself.
 *
 * One page, since the site is a single scrolling document and its sections are
 * fragments rather than URLs. Fragments do not belong in a sitemap: Google
 * indexes the page, not the anchor.
 *
 * The product pages are not listed here. Each is a separate deployment with its
 * own sitemap (/redock/sitemap.xml, /floodtide/sitemap.xml), declared alongside
 * this one in robots.ts, and duplicating them would create two sources of truth
 * that drift.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
