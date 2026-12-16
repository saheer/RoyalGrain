import type { MetadataRoute } from "next";
import { SITE_URL } from "@/sanity/lib/seo";

// /robots.txt: everything public may be crawled; only the API and the Sanity Studio are off limits
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/studio"] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
