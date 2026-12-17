import type { NextConfig } from "next";

// Static export: `npm run build` writes plain HTML/CSS/JS to /out,
// which is uploaded to public_html on the existing Apache host.
const nextConfig: NextConfig = {
  output: "export",
  // Every page is written as folder/index.html (e.g. /about/index.html), which Apache serves natively.
  trailingSlash: true,
  images: { unoptimized: true }, // images are pre-optimised by scripts/optimize-images.mjs
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;
