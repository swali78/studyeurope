import type { MetadataRoute } from "next";
import { universities } from "@/lib/data/universities";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://studypatheurope.com";
  const routes = ["", "/courses", "/universities", "/career-guidance", "/eligibility", "/compare", "/dashboard"].map(
    (r) => ({ url: `${base}${r}`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: r === "" ? 1 : 0.8 })
  );
  const uniRoutes = universities.map((u) => ({
    url: `${base}/universities/${u.id}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));
  return [...routes, ...uniRoutes];
}
