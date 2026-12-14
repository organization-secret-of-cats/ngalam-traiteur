export const locales = ["fr", "en"] as const;
export type Locale = (typeof locales)[number];

// French is served at "/" (no prefix), English at "/en".
export const defaultLocale: Locale = "fr";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function localePath(locale: Locale, hash = ""): string {
  const base = locale === defaultLocale ? "/" : `/${locale}`;
  return hash ? `${base}${hash}` : base;
}
