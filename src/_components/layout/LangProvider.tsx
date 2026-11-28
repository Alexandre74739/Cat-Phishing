"use client";

import { createContext, type ReactNode } from "react";
import { defaultLocale, type Locale } from "@/lib/i18n/config";

export const LangContext = createContext<Locale>(defaultLocale);

export function LangProvider({
  lang,
  children,
}: {
  lang: Locale;
  children: ReactNode;
}) {
  return <LangContext value={lang}>{children}</LangContext>;
}
