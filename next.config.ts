import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  // Covers are already small WebP files, so they are served as they are.
  images: { unoptimized: true },
};

export default nextConfig;
