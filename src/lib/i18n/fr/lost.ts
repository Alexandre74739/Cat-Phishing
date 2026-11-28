import type { LostTexts } from "../../lostTexts";
import { routes } from "../../navigation";

export const lost: LostTexts = {
  code: "404",
  title: "Page",
  highlight: "introuvable !",
  message:
    "Notre chat a poursuivi cette page jusque dans le néant. C’était sûrement un lien de phishing de toute façon.",
  actions: [
    {
      label: "Retour à l’accueil",
      href: routes.home,
      variant: "orange",
      icon: "home",
    },
    {
      label: "Puzzles de code",
      href: routes.code,
      variant: "mint",
      icon: "code",
    },
  ],
};
