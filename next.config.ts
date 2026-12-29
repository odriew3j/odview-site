import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static export for Cloudflare Pages (free tier).
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
