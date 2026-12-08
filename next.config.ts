import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Tailwind v4 is wired through Turbopack's CSS loader (set up by create-next-app).
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    // Serve modern, smaller formats when the browser supports them.
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
