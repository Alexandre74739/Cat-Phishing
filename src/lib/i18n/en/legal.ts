import type { LegalTexts } from "@/_components/layout/LegalPage";
import { contactLink } from "../../contact";
import { routes } from "../../navigation";

const updated = "Last updated: November 28, 2026";

export const legalNotice: LegalTexts = {
  title: "Legal notice",
  updated,
  intro: "Who makes Cat-phishing, and who hosts it.",
  sections: [
    {
      title: "Publisher",
      paragraphs: [
        "Cat-phishing is a free, non-commercial student project.",
        "Publication director: Alexandre Perez.",
        "Team: Alexandre Perez, Sabry Cheribet, Lina Fil and Ambre Mercier-Dalmasso.",
      ],
      links: [contactLink],
    },
    {
      title: "Hosting",
      paragraphs: [
        "The website is hosted by Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA (vercel.com).",
        "Online saves are stored by MongoDB Atlas (MongoDB, Inc.) on servers located in the European Union.",
      ],
    },
    {
      title: "Content and credits",
      paragraphs: [
        "The game, its texts, its cats and its puzzles belong to the Cat-phishing team. Please don't copy them without asking.",
        "Avatars come from OpenMoji, the open-source emoji project, licensed under CC BY-SA 4.0.",
      ],
      links: [
        { label: "openmoji.org", href: "https://openmoji.org" },
        {
          label: "CC BY-SA 4.0 license",
          href: "https://creativecommons.org/licenses/by-sa/4.0/",
        },
      ],
    },
    {
      title: "More",
      paragraphs: ["How we handle your data and the rules of the app:"],
      links: [
        { label: "Privacy policy", href: routes.privacy },
        { label: "Terms of use", href: routes.terms },
      ],
    },
  ],
};

export const privacy: LegalTexts = {
  title: "Privacy policy",
  updated,
  intro:
    "We collect as little as possible. No email, no age, no ads, no trackers. Here is everything, in plain words.",
  sections: [
    {
      title: "On your phone",
      paragraphs: [
        "By default, everything stays on your device, in the browser storage. Nothing is sent to us.",
      ],
      items: [
        "Player names or nicknames and their avatars",
        "Stars, badges and the treasure map",
        "Your cube cat's outfit",
      ],
    },
    {
      title: "The online save (optional)",
      paragraphs: [
        "If you choose “Save online”, we store your progress so you can find it on another device. We keep:",
      ],
      items: [
        "Your nickname and avatar",
        "Your 4-digit code, scrambled (hashed) so nobody can read it, not even us",
        "Your stars, badges and cat outfit",
        "Scrambled login keys, so your device stays connected for up to 180 days",
        "The dates your save was created and last used, and wrong code attempts (to block guessers)",
      ],
    },
    {
      title: "Why we use it",
      paragraphs: [
        "Only to run the game and the online save you asked for. We never sell, share or use your data for ads.",
        "If you are under 15, ask a parent before creating an online save.",
      ],
    },
    {
      title: "How long we keep it",
      paragraphs: [
        "An online save that is not used for 12 months is deleted automatically.",
        "You can delete it any time: remove the player in the app and tick “Also delete the online save”.",
        "To stop robots, the server counts requests per internet address (IP). These counters are deleted within one hour.",
      ],
    },
    {
      title: "Where it is stored",
      paragraphs: [
        "Online saves are stored by MongoDB Atlas, in the European Union.",
        "The website is hosted by Vercel, which handles technical data such as your IP address to show you the pages.",
      ],
    },
    {
      title: "One cookie, no trackers",
      paragraphs: [
        "We only use one small cookie, “lang”, to remember the language you picked. No advertising or tracking cookies, no analytics. Fonts are stored on our own server, so no outside service sees your visit.",
      ],
    },
    {
      title: "Your rights",
      paragraphs: [
        "You can ask to see, fix or delete your data, or say no to its use. Write to us and we will answer within one month.",
        "If you think we got it wrong, you can contact the CNIL, the French data protection authority (cnil.fr).",
      ],
      links: [contactLink],
    },
  ],
};

export const terms: LegalTexts = {
  title: "Terms of use",
  updated,
  intro:
    "The house rules of the app. By using Cat-phishing, you agree to them.",
  sections: [
    {
      title: "The app",
      paragraphs: [
        "Cat-phishing is a free companion app for a party card game, for players aged 12 and up. There is nothing to buy in the app.",
      ],
    },
    {
      title: "Nicknames",
      paragraphs: [
        "Pick a nickname, not your full name. Keep it friendly: no insults, no hate, nothing that pretends to be someone else.",
        "We may delete an online save with a nickname that breaks these rules.",
      ],
    },
    {
      title: "Your 4-digit code",
      paragraphs: [
        "Your code unlocks your online save. Keep it secret, like a real password: never share it, even with a cat.",
        "If someone tries too many wrong codes, the save is locked for a while to protect it.",
      ],
    },
    {
      title: "Play fair",
      paragraphs: ["Please don't:"],
      items: [
        "Try to break, overload or hack the app or its server",
        "Use robots or scripts to create saves or win stars",
        "Use someone else's save without their permission",
      ],
    },
    {
      title: "No guarantee",
      paragraphs: [
        "We do our best to keep the app working, but it is a student project: it can have bugs or be offline sometimes. Your progress on the device can be lost if you clear your browser data.",
        "We can change the app or these terms at any time. The date at the top shows the last update.",
      ],
    },
    {
      title: "Questions",
      paragraphs: [
        "Something wrong or unclear? Write to us. You can also read how we handle your data.",
      ],
      links: [contactLink, { label: "Privacy policy", href: routes.privacy }],
    },
  ],
};
