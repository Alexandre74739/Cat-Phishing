export const locales = ["en", "fr"] as const;

export type Locale = (typeof locales)[number];

export type Localized<T> = Record<Locale, T>;

export const defaultLocale: Locale = "en";

export const localeCookie = "lang";

export const localeNames: Localized<string> = { en: "English", fr: "Français" };

export const localeTags: Localized<string> = { en: "en-US", fr: "fr-FR" };

export const hasLocale = (value: string | undefined): value is Locale =>
  locales.some((locale) => locale === value);

const localePrefix = /^\/(en|fr)(?=\/|$|[?#])/;

export function stripLocale(path: string) {
  const rest = path.replace(localePrefix, "");
  return rest.startsWith("/") ? rest : `/${rest}`;
}

export function localizePath(path: string, lang: Locale) {
  if (!path.startsWith("/")) return path;
  const clean = stripLocale(path);
  if (lang === defaultLocale) return clean;
  return clean === "/" || /^\/[?#]/.test(clean)
    ? `/${lang}${clean.slice(1)}`
    : `/${lang}${clean}`;
}

export function matchLocale(acceptLanguage: string | null): Locale {
  const ranked = (acceptLanguage ?? "")
    .split(",")
    .map((part) => {
      const [tag, quality] = part.trim().split(";q=");
      return { tag: tag.toLowerCase().split("-")[0], q: Number(quality ?? 1) };
    })
    .sort((a, b) => b.q - a.q);
  for (const { tag } of ranked) if (hasLocale(tag)) return tag;
  return defaultLocale;
}
