import type { MetadataRoute } from "next";
import { allPaths, business } from "@/data/vflight";

export default function sitemap(): MetadataRoute.Sitemap {
  return allPaths.map((path) => ({ url: `${business.url}${path === "/" ? "" : path}` }));
}
