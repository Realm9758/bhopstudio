import type { MetadataRoute } from "next";
import { site } from "@/content/site";

/**
 * robots.txt for the whole domain.
 *
 * It has to be served from the root, and the root is this project, so this file
 * speaks for /redock as well even though that path is a rewrite to a separate
 * deployment. Both sitemaps are declared here because a sitemap reference is
 * only honoured from the robots.txt of the host it sits on.
 *
 * No PAGE is disallowed. There is no private area on this site, and blanket
 * Disallow rules are the usual way a small site accidentally de-indexes itself.
 * The pages under /redock that should stay out of search say so with their own
 * noindex tag, which is the correct tool: a Disallow would stop the crawler
 * reading that tag at all.
 *
 * /redock/api/ is the one exception, and it is not a page. Its noindex is an
 * X-Robots-Tag header, so a crawler has to fetch the endpoint to learn it
 * should not be there — and fetching /redock/api/download IS a counted
 * download that 302s to the installer. Crawlers were pulling the DMG on every
 * recrawl and the download figure was mostly bots. Nothing under /api serves
 * content a search result could ever want, so Disallow is safe here.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/redock/api/", "/floodtide/api/"] }],
    sitemap: [
      `${site.url}/sitemap.xml`,
      `${site.url}/redock/sitemap.xml`,
      `${site.url}/floodtide/sitemap.xml`,
    ],
    host: site.url,
  };
}
