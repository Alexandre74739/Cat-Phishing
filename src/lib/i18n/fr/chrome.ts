import type { ComponentProps } from "react";
import type { Footer } from "@/_components/layout/Footer";
import type { Header } from "@/_components/layout/Header";
import { routes } from "../../navigation";
import { install } from "./install";
import { player } from "./player";

const sectionLinks = [
  { label: "À propos", href: "/#about" },
  { label: "Le jeu", href: "/#game" },
  { label: "Puzzles", href: "/#puzzles" },
  { label: "FAQ", href: "/#faq" },
];

const logo = "Cat-phishing, accueil";

export const header: ComponentProps<typeof Header> = {
  logo,
  pages: [
    { label: "Jouer", href: routes.play, icon: "play" },
    { label: "Puzzles de code", href: routes.code, icon: "code" },
    { label: "Cosplay", href: routes.cosplay, icon: "cat" },
  ],
  sections: { title: "Découvre le jeu", links: sectionLinks },
  install: {
    label: "Installer l’appli",
    help: {
      dialogLabel: "Comment installer l’appli",
      closeLabel: "Fermer",
      edgeLabel: "Ou : ouvrir dans Edge",
      guide: install,
    },
  },
  players: player,
  menu: {
    open: "Ouvrir le menu",
    close: "Fermer le menu",
    pages: "Pages",
    main: "Principal",
  },
};

export const footer: ComponentProps<typeof Footer> = {
  logo,
  tagline:
    "Le jeu de cartes d’ambiance où des chats se refilent un virus autour de la table. Un seul téléphone, tous tes amis.",
  action: {
    label: "Jouer",
    href: routes.play,
    variant: "orange",
    icon: "next",
    iconSide: "end",
  },
  groups: [
    { title: "Explorer", links: sectionLinks },
    {
      title: "Jouer",
      links: [
        { label: "Lancer une partie", href: routes.play },
        { label: "Puzzles de code", href: routes.code },
        { label: "Cosplay", href: routes.cosplay },
      ],
    },
  ],
  team: {
    title: "L’équipe",
    members: ["Alexandre-Philippe Perez", "Sabry Cheribet", "Lina Fil"],
  },
  copyright: "© 2026 Cat-phishing",
  legalTitle: "Informations légales",
  legal: [
    { label: "Mentions légales", href: routes.legalNotice },
    { label: "Confidentialité", href: routes.privacy },
    { label: "Conditions d’utilisation", href: routes.terms },
  ],
};
