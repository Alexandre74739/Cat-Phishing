import type { ComponentProps } from "react";
import type { Backstage } from "@/app/[lang]/backstage/_components/Backstage";
import { routes } from "../../navigation";

export const backstage: ComponentProps<typeof Backstage>["texts"] = {
  title: "Coulisses",
  locked: "Rien à voir ici.",
  error: "Connexion perdue, réessaie.",
  phases: {
    off: "> statut : tous les téléphones sont sûrs",
    hack: "> statut : piratage en cours",
    talk: "> statut : Meownymous parle",
  },
  hack: "Pirater tous les téléphones",
  talk: "Meownymous parle",
  restore: "Restaurer l’appli",
  back: { label: "Retour à l’accueil", href: routes.home },
};
