import type { NextConfig } from "next";

/**
 * Redock is a separate Vercel project, served under this domain at
 * /redock rather than on its own domain or a subdomain.
 *
 * Why a subdirectory: a subdomain would have to earn its own search authority
 * from zero, while a path inherits bhopstudio.com's. That matters in this
 * category — the competing window managers are almost all on brand-new domains,
 * so the age of this one is the main SEO advantage the product has.
 *
 * The upstream project sets a matching `basePath`, so the prefix is present on
 * both sides of the rewrite. Two rules are required: the wildcard does not
 * match the bare root, so `/redock` itself needs its own.
 */
const WINDOW_SNAP_UPSTREAM = "https://window-snap-pro-site.vercel.app";
const WINDOW_SNAP_PATH = "/redock";

const nextConfig: NextConfig = {
  reactStrictMode: true,

  async rewrites() {
    return [
      {
        source: WINDOW_SNAP_PATH,
        destination: `${WINDOW_SNAP_UPSTREAM}${WINDOW_SNAP_PATH}`,
      },
      {
        source: `${WINDOW_SNAP_PATH}/:path*`,
        destination: `${WINDOW_SNAP_UPSTREAM}${WINDOW_SNAP_PATH}/:path*`,
      },
    ];
  },
};

export default nextConfig;
