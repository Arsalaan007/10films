import type { NextConfig } from "next";

// Static export: `npm run build` writes a plain HTML site to /out,
// deployable to GitHub Pages, Netlify, Vercel or any shared host.
// On GitHub Pages the site lives under /<repo-name>; the deploy workflow sets
// NEXT_PUBLIC_BASE_PATH for that. Leave it empty for a custom domain (10films.tv).
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  basePath,
};

export default nextConfig;
