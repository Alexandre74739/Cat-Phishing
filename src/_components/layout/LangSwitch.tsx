"use client";

import { motion, useReducedMotion } from "motion/react";
import { useId, useState, type MouseEvent } from "react";
import { useLang, useLocalPathname } from "@/hooks/useLang";
import {
  localeNames,
  locales,
  localizePath,
  type Locale,
} from "@/lib/i18n/config";
import { saveLocale } from "@/lib/i18n/cookie";
import { playClickSound } from "@/lib/sound";

const slide = { type: "spring", stiffness: 520, damping: 32 } as const;

const isPlainClick = (event: MouseEvent) =>
  event.button === 0 &&
  !event.metaKey &&
  !event.ctrlKey &&
  !event.shiftKey &&
  !event.altKey;

export function LangSwitch({ label }: { label: string }) {
  const current = useLang();
  const path = useLocalPathname();
  const pill = useId();
  const reduceMotion = useReducedMotion();
  const [selected, setSelected] = useState(current);

  const choose = (event: MouseEvent<HTMLAnchorElement>, lang: Locale) => {
    saveLocale(lang);
    if (!isPlainClick(event)) return;
    event.preventDefault();
    if (lang === selected) return;
    playClickSound();
    setSelected(lang);
    const href = event.currentTarget.href;
    window.setTimeout(
      () => window.location.assign(href),
      reduceMotion ? 0 : 280,
    );
  };

  return (
    <nav
      aria-label={label}
      className="toon flex shrink-0 gap-1 rounded-full bg-paper p-1 font-ui text-lg font-bold"
    >
      {locales.map((lang) => (
        <motion.a
          key={lang}
          href={localizePath(path, lang)}
          hrefLang={lang}
          lang={lang}
          aria-current={lang === current ? "true" : undefined}
          onClick={(event) => choose(event, lang)}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.9 }}
          className={`relative isolate grid min-h-10 min-w-14 place-items-center rounded-full px-3 uppercase transition-colors duration-200 ${lang === selected ? "text-paper" : "text-ink hover:text-grape"}`}
        >
          {lang === selected && (
            <motion.span
              layoutId={pill}
              transition={slide}
              className="absolute inset-0 -z-10 rounded-full bg-grape"
            />
          )}
          <span aria-hidden="true">{lang}</span>
          <span className="sr-only">{localeNames[lang]}</span>
        </motion.a>
      ))}
    </nav>
  );
}
