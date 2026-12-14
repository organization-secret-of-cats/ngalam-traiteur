import type { MetadataRoute } from "next";

import { SITE_URL } from "@/src/config/site";
import { dishes } from "@/src/data/dishes";
import { landings } from "@/src/data/landings";
import { localePath, locales, type Locale } from "@/src/i18n/config";

// Bump when page content changes meaningfully.
const LAST_MODIFIED = new Date("2026-12-10");

const url = (path: string) => `${SITE_URL}${path}`;
const prefix = (l: Locale) => (localePath(l) === "/" ? "" : localePath(l));

export default function sitemap(): MetadataRoute.Sitemap {
  const dishImages = [...new Set(dishes.map((d) => url(`/photos/1/${d.image}`)))];

  const home: MetadataRoute.Sitemap = locales.map((l) => ({
    url: url(localePath(l)),
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: l === "fr" ? 1 : 0.8,
    alternates: { languages: Object.fromEntries(locales.map((x) => [x, url(localePath(x))])) },
    images: [url("/og-image.jpg"), ...dishImages],
  }));

  const pages: MetadataRoute.Sitemap = landings.flatMap((landing) =>
    locales.map((l) => ({
      url: url(`${prefix(l)}/${landing.slug[l]}`),
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly" as const,
      priority: l === "fr" ? 0.9 : 0.7,
      alternates: {
        languages: Object.fromEntries(locales.map((x) => [x, url(`${prefix(x)}/${landing.slug[x]}`)])),
      },
      images: [url(`/photos/1/${landing.image}`)],
    })),
  );

  return [...home, ...pages];
}
