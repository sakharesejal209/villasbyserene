import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {},
  images: {
    domains: ["firebasestorage.googleapis.com", "lh3.googleusercontent.com"],
  },
  webpack: (config) => {
    config.watchOptions = {
      ...config.watchOptions,
      ignored: [
        "**/node_modules/**",
        "**/.next/**",
        "C:\\Users\\sejal\\AppData\\Local\\Microsoft\\WindowsApps\\**",
      ],
    };
    return config;
  },

  async redirects() {
    return [
      {
        source: "/property/3bhk-khandala-villa-(.*)",
        destination: "/property/3bhk-khandala-villa",
        permanent: true,
      },
      {
        source: "/property/air-eco-stay-by-serene-(.*)",
        destination: "/property/air-eco-stay-by-serene",
        permanent: true,
      },
      {
        source: "/property/cliff-view-villa-(.*)",
        destination: "/property/cliff-view-villa",
        permanent: true,
      },
      {
        source: "/property/coram8-villa-(.*)",
        destination: "/property/coram8-villa",
        permanent: true,
      },
      {
        source: "/property/deena-villa-(.*)",
        destination: "/property/deena-villa",
        permanent: true,
      },
      {
        source: "/property/elara-villa-(.*)",
        destination: "/property/elara-villa",
        permanent: true,
      },
      {
        source: "/property/green-meadows-villa-(.*)",
        destination: "/property/green-meadows-villa",
        permanent: true,
      },
      {
        source: "/property/house-of-mars-(.*)",
        destination: "/property/house-of-mars",
        permanent: true,
      },
      {
        source: "/property/niva-villa-by-serene-(.*)",
        destination: "/property/niva-villa-by-serene",
        permanent: true,
      },
      {
        source: "/property/ocean-pearl-villa-by-serene-(.*)",
        destination: "/property/ocean-pearl-villa-by-serene",
        permanent: true,
      },
      {
        source: "/property/one-cherry-blossom-villa-(.*)",
        destination: "/property/one-cherry-blossom-villa",
        permanent: true,
      },
      {
        source: "/property/poonam-villa-by-serene-(.*)",
        destination: "/property/poonam-villa-by-serene",
        permanent: true,
      },
      {
        source: "/property/ritams-villa-(.*)",
        destination: "/property/ritams-villa",
        permanent: true,
      },
      {
        source: "/property/rivermont-villa-(.*)",
        destination: "/property/rivermont-villa",
        permanent: true,
      },
      {
        source: "/property/shivalay-villa-by-serene-(.*)",
        destination: "/property/shivalay-villa-by-serene",
        permanent: true,
      },
      {
        source: "/property/the-story-villa-by-serene-(.*)",
        destination: "/property/the-story-villa-by-serene",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
