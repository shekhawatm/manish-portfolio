import type { MetadataRoute } from "next";
import { site } from "@/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/journey", "/built", "/approach", "/praise", "/hello"].map((p) => ({
    url: `${site.url}${p}`,
    changeFrequency: "monthly",
    priority: p ? 0.7 : 1,
  }));
}
