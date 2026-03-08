import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/belerion',
  reactCompiler: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
