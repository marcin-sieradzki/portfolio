import type { MetadataRoute } from "next";
import { LOCALE_PATH, LOCALES, SITE_URL, workPath } from "@/i18n/config";
import { PROJECTS } from "@/lib/works";

export const dynamic = "force-static";

/* The home page and every project's page, one entry per language, each listing every language of the page (hreflang), as the <head> does. */
export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => (path === "/" ? SITE_URL + "/" : SITE_URL + path);
  const languages = Object.fromEntries([
    ...LOCALES.map((l) => [l, url(LOCALE_PATH[l])]),
    ["x-default", url(LOCALE_PATH.en)],
  ]);
  const home: MetadataRoute.Sitemap = LOCALES.map((l) => ({
    url: url(LOCALE_PATH[l]),
    changeFrequency: "monthly",
    priority: l === "en" ? 1 : 0.8,
    alternates: { languages },
  }));
  /* Every project's own page, in each language. */
  const work: MetadataRoute.Sitemap = PROJECTS.flatMap((p) => {
    const alt = Object.fromEntries([
      ...LOCALES.map((l) => [l, url(workPath(l, p.id))]),
      ["x-default", url(workPath("en", p.id))],
    ]);
    return LOCALES.map((l) => ({
      url: url(workPath(l, p.id)),
      changeFrequency: "monthly" as const,
      priority: l === "en" ? 0.7 : 0.5,
      alternates: { languages: alt },
    }));
  });
  return [...home, ...work];
}
