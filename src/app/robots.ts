import type { MetadataRoute } from "next";

// Serves /robots.txt (currently a 404).
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: "https://www.villasbyserene.in/sitemap.xml",
  };
}
