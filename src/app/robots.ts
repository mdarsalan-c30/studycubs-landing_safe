import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = "https://studycubs.com";

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin/", "/api/", "/debug-sanity/"],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}

