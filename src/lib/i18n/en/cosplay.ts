import type { ComponentProps } from "react";
import type { Wardrobe } from "@/app/[lang]/(site)/cosplay/_components/Wardrobe";

export type CosplayTexts = {
  title: string;
  intro: string;
  wardrobe: ComponentProps<typeof Wardrobe>["texts"];
};

export const cosplay: CosplayTexts = {
  title: "Cosplay",
  intro:
    "Win stars and badges in the code puzzles to unlock new fur colors, hats, glasses, collars, capes and magic trails for your cube cat!",
  wardrobe: {
    preview: "Your cube cat in its outfit",
    stars: "stars won",
    nextGift: "Next gift: {item}",
    giftProgress: "Stars for the next gift",
    allUnlocked: "You unlocked everything. Amazing coder!",
    categories: "Outfit parts",
    slots: {
      fur: "Fur",
      hat: "Hats",
      face: "Face",
      neck: "Neck",
      back: "Back",
      trail: "Trails",
    },
    locked: "locked, {lock}",
    lockStars: "{count} stars",
    lockBadge: "Badge “{badge}”",
    newSecretBadge: "New secret badge: {badge}!",
  },
};
