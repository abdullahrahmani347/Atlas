import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  allowedDevOrigins: ["*.space-z.ai"],
  // Disable Turbopack's persistent caching to reduce memory usage
  experimental: {
    // Reduce memory usage during development
    optimizePackageImports: ["lucide-react"],
  },
  // Disable webpack/ turbopack source maps in dev to reduce memory
  productionBrowserSourceMaps: false,
};

export default nextConfig;
