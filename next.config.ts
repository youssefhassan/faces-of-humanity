import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'bfldeliveryprodeu4.blob.core.windows.net',
        pathname: '/results/**',
      },
      {
        protocol: 'https',
        hostname: '*.blob.core.windows.net',
        pathname: '/results/**',
      },
    ],
  },
  // Old chapter addresses from the first version of the book.
  async redirects() {
    return [
      { source: '/book/introduction', destination: '/book/test', permanent: false },
      { source: '/book/chapter-1', destination: '/book/illusion', permanent: false },
      { source: '/book/chapter-2', destination: '/book/look', permanent: false },
      { source: '/book/chapter-3', destination: '/book/test', permanent: false },
      { source: '/book/chapter-4', destination: '/book/training', permanent: false },
      { source: '/book/chapter-5', destination: '/book/journey', permanent: false },
      { source: '/book/chapter-x', destination: '/book/contribute', permanent: false },
    ];
  },
};

export default nextConfig;
