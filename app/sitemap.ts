import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/data";

/** Generates /sitemap.xml. A single-page site has one URL. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.url,
      // A fixed date (not `new Date()`) keeps this route fully static.
      lastModified: new Date("2026-12-04"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
