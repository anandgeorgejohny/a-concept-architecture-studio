import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
    qualities: [80, 85, 90],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 2400],
    imageSizes: [256, 384, 512],
    formats: ["image/avif", "image/webp"],
  },
  serverExternalPackages: ["pg"],
};
export default nextConfig;
