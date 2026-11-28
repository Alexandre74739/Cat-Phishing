"use client";

import Image from "next/image";
import { cardHeight, cardImage, cardWidth, type CardId } from "@/lib/cards";
import { useLang } from "@/hooks/useLang";
import type { Locale } from "@/lib/i18n/config";

type GameCardProps = {
  card: CardId;
  lang?: Locale;
  alt?: string;
  sizes?: string;
  className?: string;
};

export function GameCard({
  card,
  lang,
  alt = "",
  sizes = "128px",
  className = "",
}: GameCardProps) {
  const siteLang = useLang();

  return (
    <span className={`block rounded-xl ${className}`}>
      <Image
        src={cardImage(card, lang ?? siteLang)}
        alt={alt}
        width={cardWidth}
        height={cardHeight}
        sizes={sizes}
        draggable={false}
        className="block aspect-400/612 h-auto w-full rounded-xl border-[3px] border-ink object-cover select-none"
      />
    </span>
  );
}
