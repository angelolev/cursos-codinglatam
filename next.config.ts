import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "vz-fefbc3dc-ab2.b-cdn.net",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
      {
        protocol: "https",
        hostname: "plataformacl.s3.us-east-2.amazonaws.com",
      },
      {
        protocol: "https",
        hostname: "ui-avatars.com",
      },
    ],
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  // Enable modern JavaScript features for better performance
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
  // Compiler optimizations
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  // "Claude de 0 a 100" pasó de /claude-de-0-a-100 a /claude (y el curso de
  // Claude Code, que estaba en /claude, ahora vive en /claude-code). La URL
  // anterior ya circula en anuncios y mensajes, así que redirige a la nueva.
  async redirects() {
    return [
      {
        source: "/claude-de-0-a-100",
        destination: "/claude",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
