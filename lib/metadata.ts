import type { Metadata, Viewport } from "next";
import { dicts } from "./i18n";
import { SITE_URL, paths, type Lang } from "@/content/site";

export const alternates = {
  en: `${SITE_URL}/`,
  "pt-BR": `${SITE_URL}/pt`,
  "x-default": `${SITE_URL}/`,
};

export function buildMetadata(lang: Lang): Metadata {
  const d = dicts[lang].meta;
  const url = lang === "en" ? `${SITE_URL}/` : `${SITE_URL}${paths.pt}`;
  const og = lang === "en" ? "/og-en.png" : "/og-pt.png";
  return {
    metadataBase: new URL(SITE_URL),
    title: d.title,
    description: d.description,
    authors: [{ name: "Jonatas Silveira" }],
    alternates: { canonical: url, languages: alternates },
    openGraph: {
      type: "profile",
      url,
      title: d.title,
      description: d.description,
      siteName: "Jonatas Silveira",
      locale: d.ogLocale,
      alternateLocale: lang === "en" ? ["pt_BR"] : ["en_CA"],
      images: [{ url: og, width: 1200, height: 630, alt: d.ogAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: d.title,
      description: d.description,
      images: [og],
    },
    robots: { index: true, follow: true },
    icons: { icon: "/icon.svg" },
  };
}

export const viewport: Viewport = {
  themeColor: "#0c1220",
  width: "device-width",
  initialScale: 1,
};
