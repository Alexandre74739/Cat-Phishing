import type { ComponentProps } from "react";
import type { Footer } from "@/_components/layout/Footer";
import type { Header } from "@/_components/layout/Header";
import { routes } from "../../navigation";
import { install } from "./install";
import { player } from "./player";

const sectionLinks = [
  { label: "About", href: "/#about" },
  { label: "The game", href: "/#game" },
  { label: "Puzzles", href: "/#puzzles" },
  { label: "FAQ", href: "/#faq" },
];

const logo = "Cat-phishing, home";

export const header: ComponentProps<typeof Header> = {
  logo,
  pages: [
    { label: "Play", href: routes.play, icon: "play" },
    { label: "Code puzzles", href: routes.code, icon: "code" },
    { label: "Cosplay", href: routes.cosplay, icon: "cat" },
  ],
  sections: { title: "Discover the game", links: sectionLinks },
  install: {
    label: "Install the app",
    help: {
      dialogLabel: "How to install the app",
      closeLabel: "Close",
      edgeLabel: "Or: open in Edge",
      guide: install,
    },
  },
  players: player,
  menu: {
    open: "Open menu",
    close: "Close menu",
    pages: "Pages",
    main: "Main",
  },
};

export const footer: ComponentProps<typeof Footer> = {
  logo,
  tagline:
    "The party card game where cats pass a virus around the table. One phone, all your friends.",
  action: {
    label: "Play now",
    href: routes.play,
    variant: "orange",
    icon: "next",
    iconSide: "end",
  },
  groups: [
    { title: "Explore", links: sectionLinks },
    {
      title: "Play",
      links: [
        { label: "Start a game", href: routes.play },
        { label: "Code puzzles", href: routes.code },
        { label: "Cosplay", href: routes.cosplay },
      ],
    },
  ],
  team: {
    title: "The team",
    members: ["Alexandre-Philippe Perez", "Sabry Cheribet", "Lina Fil"],
  },
  copyright: "© 2026 Cat-phishing",
  legalTitle: "Legal",
  legal: [
    { label: "Legal notice", href: routes.legalNotice },
    { label: "Privacy policy", href: routes.privacy },
    { label: "Terms of use", href: routes.terms },
  ],
};
