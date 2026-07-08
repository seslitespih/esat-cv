/** @type {import('next').NextConfig} */

// Served from the root of the custom domain (esatsaglam.com), so no basePath.
const nextConfig = {
  reactStrictMode: true,
  // Fully static site (no server features) — exports to `out/`.
  output: "export",
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  env: {
    NEXT_PUBLIC_BASE_PATH: "",
  },
};

export default nextConfig;
