import type { Metadata } from "next";
import { locales, localizePath } from "./config";
import type { MetaTexts } from "./en/meta";
import { getLang } from "./lang";
import { texts } from "./texts";

type MetaPage = Exclude<keyof MetaTexts, "site" | "description">;

export async function pageMetadata(
  page: MetaPage,
  path: string,
  extra: Metadata = {},
): Promise<Metadata> {
  const lang = await getLang();
  const { meta } = texts[lang];
  const { title, description } = meta[page];

  return {
    title: page === "home" ? meta.site : `${title} · ${meta.site}`,
    description: description ?? meta.description,
    alternates: {
      canonical: localizePath(path, lang),
      languages: Object.fromEntries(
        locales.map((locale) => [locale, localizePath(path, locale)]),
      ),
    },
    ...extra,
  };
}
