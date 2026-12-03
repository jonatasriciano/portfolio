import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/site";
import { alternates } from "@/lib/metadata";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { en: alternates.en, "pt-BR": alternates["pt-BR"], "x-default": alternates["x-default"] };
  return [
    { url: `${SITE_URL}/`, changeFrequency: "monthly", priority: 1, alternates: { languages } },
    { url: `${SITE_URL}/pt`, changeFrequency: "monthly", priority: 0.8, alternates: { languages } },
  ];
}
