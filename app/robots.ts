import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: "https://forex.kenvoracapital.com/sitemap.xml",
    host: "https://forex.kenvoracapital.com",
  };
}
