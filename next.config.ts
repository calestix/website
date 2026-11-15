import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /**
   * Static HTML export — required for Cloudflare Pages.
   * Every route in this site is static, so nothing is lost.
   * Output lands in ./out, which is what Pages serves.
   */
  output: "export",

  /**
   * Cloudflare Pages has no Next.js image optimisation server,
   * so images are served as-is.
   */
  images: {
    unoptimized: true,
  },

  /**
   * Emits /about/index.html instead of /about.html, which keeps
   * clean URLs working on Pages without extra redirect rules.
   */
  trailingSlash: true,
};

export default nextConfig;
