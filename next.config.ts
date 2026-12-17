import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/suor-e-juros",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
