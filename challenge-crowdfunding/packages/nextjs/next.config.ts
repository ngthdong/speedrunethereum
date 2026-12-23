import type { NextConfig } from "next";


const nextConfig: NextConfig = {
  reactStrictMode: true,
  devIndicators: false,
  typescript: {
    ignoreBuildErrors: true
  }
};

const isIpfs = process.env.NEXT_PUBLIC_IPFS_BUILD === "true";

if (isIpfs) {
  nextConfig.output = "export";
  nextConfig.trailingSlash = true;
  // Set when the site is served from a subfolder, e.g. GitHub Pages
  nextConfig.basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  nextConfig.images = {
    unoptimized: true,
  };
}



module.exports = nextConfig;