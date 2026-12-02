import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    {
      url: "https://forex.kenvoracapital.com/",
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: "https://forex.kenvoracapital.com/privacy-policy",
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: "https://forex.kenvoracapital.com/terms-and-conditions",
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.4,
    },
  ];
}
