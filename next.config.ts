import type { NextConfig } from "next";

/**
 * Products live under this domain at a path rather than on their own domains
 * or subdomains.
 *
 * Why a subdirectory: a subdomain would have to earn its own search authority
 * from zero, while a path inherits bhopstudio.com's. That matters in these
 * categories, where the competitors are almost all on brand-new domains, so
 * the age of this one is the main SEO advantage the products have.
 *
 * Each upstream project sets a matching `basePath`, so the prefix is present
 * on both sides of the rewrite. Two rules are required per product: the
 * wildcard does not match the bare root, so `/redock` itself needs its own.
 */
const ZONES: { path: string; upstream: string }[] = [
  { path: "/redock", upstream: "https://window-snap-pro-site.vercel.app" },
  { path: "/ironclad", upstream: "https://isthisvibecoded-one.vercel.app" },
  { path: "/floodtide", upstream: "https://floodtide-site.vercel.app" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,

  /**
   * `beforeFiles`, not the default `afterFiles`.
   *
   * A bare array is `afterFiles`, which runs only once the filesystem and
   * static-asset routes have declined the request. That is fine for a zone's
   * pages, but it loses the zone's build output: a request for
   * /ironclad/_next/static/immutable/... is claimed by this project's own
   * static handling and answered with a 404 before the rewrite is consulted,
   * so the child renders unstyled.
   *
   * `beforeFiles` is checked ahead of all of that, so anything under a zone
   * prefix reaches the zone regardless of what it looks like. Nothing in this
   * project is served from those prefixes, so there is nothing to shadow.
   */
  /**
   * The product that lived at /uptide is Floodtide now. Old search results
   * and links must land on the new name with a permanent redirect, so the
   * engines transfer the URLs instead of serving dead 404s under the old
   * brand. Path-preserving: the page names survived the rename, and a
   * redirect into Floodtide's 404 still tells the engines the old URL is
   * gone for good.
   */
  async redirects() {
    return [
      { source: "/uptide", destination: "/floodtide", permanent: true },
      { source: "/uptide/:path*", destination: "/floodtide/:path*", permanent: true },
    ];
  },

  async rewrites() {
    return {
      beforeFiles: ZONES.flatMap(({ path, upstream }) => [
        {
          source: path,
          destination: `${upstream}${path}`,
        },
        {
          source: `${path}/:path*`,
          destination: `${upstream}${path}/:path*`,
        },
      ]),
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
