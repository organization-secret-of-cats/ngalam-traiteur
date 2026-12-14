import type { Metadata } from "next";

import { SITE_URL, business } from "../config/site";
import { defaultLocale, type Locale } from "../i18n/config";

interface PageMetaInput {
  locale: Locale;
  title: string;
  description: string;
  // Path of this page in every language, e.g. { fr: "/", en: "/en" }.
  paths: Record<Locale, string>;
  keywords?: string[];
  image?: { url: string; alt: string; width?: number; height?: number };
}

// Canonical URL, hreflang alternates, Open Graph and Twitter for one page.
export function pageMetadata({ locale, title, description, paths, keywords, image }: PageMetaInput): Metadata {
  const url = `${SITE_URL}${paths[locale]}`;
  const img = image ?? { url: "/og-image.jpg", alt: business.name, width: 1200, height: 630 };

  return {
    title: { absolute: title },
    description,
    keywords,
    alternates: {
      canonical: url,
      languages: {
        fr: `${SITE_URL}${paths.fr}`,
        en: `${SITE_URL}${paths.en}`,
        "x-default": `${SITE_URL}${paths[defaultLocale]}`,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: business.name,
      locale: locale === "fr" ? "fr_FR" : "en_GB",
      alternateLocale: locale === "fr" ? ["en_GB"] : ["fr_FR"],
      type: "website",
      images: [img],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [img.url],
    },
  };
}
