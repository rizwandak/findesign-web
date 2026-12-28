import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      {
        source: "/layanan/x-banner-sidang",
        destination: "/layanan/banner-sidang-wisuda",
        permanent: true,
      },
      {
        source: "/layanan/banner-foto-sidang-trial",
        destination: "/layanan/banner-sidang-wisuda#addons",
        permanent: true,
      },
    ];
  },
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
