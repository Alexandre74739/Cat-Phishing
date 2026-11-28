"use client";

import { useRef, useState } from "react";
import { Button } from "@/_components/ui/Button";
import { CheckList } from "@/_components/ui/CheckList";
import { CloseButton } from "@/_components/ui/CloseButton";
import { useDismiss } from "@/hooks/useDismiss";
import { useLang } from "@/hooks/useLang";
import { printPapers, printSheets } from "@/lib/cards";
import { locales, type Locale } from "@/lib/i18n/config";
import { GameCard } from "../cards/GameCard";
import type { PrintTexts } from "../types";

type PrintDialogProps = { texts: PrintTexts; onClose: () => void };

export function PrintDialog({ texts, onClose }: PrintDialogProps) {
  const siteLang = useLang();
  const [lang, setLang] = useState<Locale>(siteLang);
  const box = useRef<HTMLDivElement>(null);
  useDismiss(true, onClose, { box });

  return (
    <div className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-ink/40 p-4">
      <div
        ref={box}
        role="dialog"
        aria-modal="true"
        aria-labelledby="print-title"
        className="toon flex w-full max-w-md flex-col gap-4 rounded-4xl bg-cream p-5"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2
              id="print-title"
              className="font-display text-3xl tracking-wide"
            >
              {texts.title}
            </h2>
            <p className="font-ui font-semibold text-ink-soft">{texts.intro}</p>
          </div>
          <CloseButton label={texts.close} onClick={onClose} autoFocus />
        </div>
        <h3 id="print-language" className="font-ui text-lg font-bold">
          {texts.language}
        </h3>
        <div
          role="group"
          aria-labelledby="print-language"
          className="grid grid-cols-2 gap-3"
        >
          {locales.map((option) => (
            <button
              key={option}
              type="button"
              lang={option}
              aria-pressed={lang === option}
              onClick={() => setLang(option)}
              className={`pressable flex flex-col items-center gap-2 rounded-3xl border-[3px] border-ink p-3 font-ui text-lg font-bold ${
                lang === option ? "bg-action-soft shadow-pop" : "bg-paper"
              }`}
            >
              <GameCard
                card="furr-wall"
                lang={option}
                sizes="96px"
                className="w-20"
              />
              {texts.languages[option]}
            </button>
          ))}
        </div>
        <h3 className="font-ui text-lg font-bold">{texts.paper}</h3>
        <div className="grid grid-cols-2 gap-3">
          {printPapers.map((paper) => (
            <Button
              key={paper}
              href={printSheets(lang, paper)}
              download
              variant={paper === "a4" ? "orange" : "mint"}
              size="sm"
              icon="install"
              fullWidth
            >
              {texts.papers[paper]}
            </Button>
          ))}
        </div>
        <CheckList items={texts.tips} className="flex flex-col gap-2" />
      </div>
    </div>
  );
}
