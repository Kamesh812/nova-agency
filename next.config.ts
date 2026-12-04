import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
    // Put the (small) stylesheet inside the HTML instead of a separate file,
    // so it no longer blocks the first render with an extra request.
    inlineCss: true,
  },
  // Image optimisation: serve AVIF (usually 20–30% smaller than WebP) to
  // browsers that support it, WebP to the rest. `qualities` lists the quality
  // values components may request (Next.js 16 only allows listed values).
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [60, 75],
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
