import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: ['localhost'],
    formats: ['image/webp', 'image/avif'],
  },
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
