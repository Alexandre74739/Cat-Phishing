type PageMeta = { title: string; description?: string };

export type MetaTexts = {
  site: string;
  description: string;
  home: PageMeta;
  play: PageMeta;
  code: PageMeta;
  cosplay: PageMeta;
  legalNotice: PageMeta;
  privacy: PageMeta;
  terms: PageMeta;
  backstage: PageMeta;
  notFound: PageMeta;
};

export const meta: MetaTexts = {
  site: "Cat-phishing",
  description:
    "The party card game where cats pass a virus around and crack code puzzles. One phone, all your friends.",
  home: { title: "Cat-phishing" },
  play: {
    title: "Play",
    description:
      "Game Assistant Mode: read the rules, seat the players and pass the cat-ware around the table.",
  },
  code: {
    title: "Code puzzles",
    description: "Guide the cube cat through the network with code blocks.",
  },
  cosplay: {
    title: "Cosplay",
    description:
      "Dress up the cube cat with the stars you win in code puzzles.",
  },
  legalNotice: {
    title: "Legal notice",
    description: "Who publishes and hosts Cat-phishing.",
  },
  privacy: {
    title: "Privacy policy",
    description: "What data Cat-phishing keeps, why, and how to delete it.",
  },
  terms: {
    title: "Terms of use",
    description: "The house rules of the Cat-phishing app.",
  },
  backstage: { title: "Backstage" },
  notFound: { title: "Page not found" },
};
