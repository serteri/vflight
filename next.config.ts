import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    // The one old URL whose address changes.
    return [
      {
        source: "/ppl-%26-cpl-vfr-%2F-nvfr-nav-1",
        destination: "/ppl-cpl-vfr-nvfr-nav",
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
