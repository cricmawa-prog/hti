import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://htitradinginstitute.com/",
      lastModified: new Date("2025-05-12"),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: "https://htitradinginstitute.com/#courses",
      lastModified: new Date("2025-05-12"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: "https://htitradinginstitute.com/#about",
      lastModified: new Date("2025-05-12"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://htitradinginstitute.com/#contact",
      lastModified: new Date("2025-05-12"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
