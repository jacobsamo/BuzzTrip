import type { NextConfig } from "next";
import "./env";

const nextConfig: NextConfig = {
  pageExtensions: ["js", "jsx", "ts", "tsx"],
  transpilePackages: ["@buzztrip/backend", "@buzztrip/components"],
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
  skipTrailingSlashRedirect: true,
};

export default nextConfig;
