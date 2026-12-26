import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
    // Local sandbox only: its DNS resolves Unsplash to a private IP and Next blocks
    // the optimizer. Never set ALLOW_LOCAL_IMAGE_IP in production.
    dangerouslyAllowLocalIP: process.env.ALLOW_LOCAL_IMAGE_IP === "1",
    qualities: [80, 82, 85, 88, 90],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 2400],
    imageSizes: [256, 384, 512],
    formats: ["image/avif", "image/webp"],
  },
  serverExternalPackages: ["pg"],
};
export default nextConfig;
