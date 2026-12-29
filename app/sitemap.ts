import type { MetadataRoute } from "next";
import { publicPages, site } from "@/lib/config";

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPages.map((path) => ({ url: `${site.url}${path === "/" ? "" : path}`, changeFrequency: "weekly", priority: path === "/" ? 1 : 0.8 }));
}
