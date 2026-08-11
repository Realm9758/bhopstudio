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
];

const nextConfig: NextConfig = {
  reactStrictMode: true,

  async rewrites() {
    return ZONES.flatMap(({ path, upstream }) => [
      {
        source: path,
        destination: `${upstream}${path}`,
      },
      {
        source: `${path}/:path*`,
        destination: `${upstream}${path}/:path*`,
      },
    ]);
  },
};

export default nextConfig;
