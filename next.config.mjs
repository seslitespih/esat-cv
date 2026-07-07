/** @type {import('next').NextConfig} */

// When deploying to GitHub Pages the site is served from /<repo>, so we need
// a basePath. Locally (and on root-domain hosts) it stays empty.
const isPages = process.env.GH_PAGES === "true";
const repo = "esat-cv";
const basePath = isPages ? `/${repo}` : "";

const nextConfig = {
  reactStrictMode: true,
  // Fully static site (no server features) — exports to `out/`.
  output: "export",
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  basePath: basePath || undefined,
  assetPrefix: basePath || undefined,
  // Exposed to the client so plain <img>/asset paths can respect the basePath.
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;
