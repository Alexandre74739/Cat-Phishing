import { lang } from "next/root-params";
import { defaultLocale, hasLocale, type Locale } from "./config";
import { texts } from "./texts";

export async function getLang(): Promise<Locale> {
  const value = await lang();
  return hasLocale(value) ? value : defaultLocale;
}

export const getTexts = async () => texts[await getLang()];
