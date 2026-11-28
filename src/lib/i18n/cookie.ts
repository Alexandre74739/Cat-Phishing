import { localeCookie, type Locale } from "./config";

export function saveLocale(lang: Locale) {
  document.cookie = `${localeCookie}=${lang}; path=/; max-age=31536000; samesite=lax`;
}
