import type { NextConfig } from "next";

// When BUILD_TARGET=static we emit a fully static HTML export (out/).
// The admin/API are moved aside for that build (they need a server).
const isStatic = process.env.BUILD_TARGET === "static";

const nextConfig: NextConfig = {
  ...(isStatic ? { output: "export" as const } : {}),
  images: {
    formats: ["image/avif", "image/webp"],
    // Static export and dev both need unoptimized (no image server at runtime).
    unoptimized: isStatic || process.env.NODE_ENV !== "production",
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/**" },
      { protocol: "https", hostname: "plus.unsplash.com", pathname: "/**" },
    ],
  },
};

export default nextConfig;
