import { defaultLocale, type Locale } from "./i18n/config";

export const cardIds = [
  "feline-system",
  "script-kitty",
  "root-kitty",
  "trojan-cat",
  "stalker-cat",
  "meownymous",
  "furr-wall",
  "paws-word",
  "claw-jacking",
  "spy-cat",
  "cat-ware",
] as const;

export type CardId = (typeof cardIds)[number];

export const cardWidth = 400;
export const cardHeight = 612;

const translatedCards: CardId[] = [
  "furr-wall",
  "paws-word",
  "claw-jacking",
  "spy-cat",
  "cat-ware",
];

export const cardImage = (id: CardId, lang: Locale = defaultLocale) =>
  lang !== defaultLocale && translatedCards.includes(id)
    ? `/cards/${lang}/${id}.webp`
    : `/cards/${id}.webp`;

export const printPapers = ["a4", "a3"] as const;

export type PrintPaper = (typeof printPapers)[number];

export const printSheets = (lang: Locale, paper: PrintPaper) =>
  `/print/cat-phishing-cards-${lang}-${paper}.pdf`;
