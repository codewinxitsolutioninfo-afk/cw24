import type { MetadataRoute } from "next";
import { clinic } from "@/config/clinic";
import { routing } from "@/i18n/routing";

export default function sitemap(): MetadataRoute.Sitemap {
  return routing.locales.map((l) => ({
    url: `${clinic.url}/${l}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: l === routing.defaultLocale ? 1 : 0.9,
    alternates: { languages: Object.fromEntries(routing.locales.map((x) => [x, `${clinic.url}/${x}`])) },
  }));
}
