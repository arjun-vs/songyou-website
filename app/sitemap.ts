import type { MetadataRoute } from "next";
import { site } from "@/lib/config";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/download", "/apps", "/about"].map((path) => ({ url: `${site.url}${path}`, changeFrequency: "weekly", priority: path === "" ? 1 : 0.8 }));
}
