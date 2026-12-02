import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { treatments } from "@/data/treatments";
import { dentists } from "@/data/dentists";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    "",
    "/about",
    "/dentists",
    "/treatments",
    "/appointment",
    "/patient-stories",
    "/gallery",
    "/faqs",
    "/contact",
    "/privacy",
    "/terms",
  ];
  const paths = [
    ...staticPaths,
    ...treatments.map((t) => `/treatments/${t.slug}`),
    ...dentists.map((d) => `/dentists/${d.slug}`),
  ];
  const lastModified = new Date();
  return paths.map((p) => ({
    url: `${siteConfig.url}${p}`,
    lastModified,
    changeFrequency: p === "" ? "weekly" : "monthly",
    priority: p === "" ? 1 : p.split("/").length > 2 ? 0.6 : 0.8,
  }));
}
