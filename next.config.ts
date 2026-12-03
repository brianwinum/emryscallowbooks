import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  trailingSlash: true,
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    // The 2026-12-02 build served the book at /the-night-charter.
    return [{ source: "/the-night-charter", destination: "/books/the-night-charter/", permanent: true }];
  },
};

export default nextConfig;
