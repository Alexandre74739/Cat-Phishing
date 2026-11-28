import type { HackTexts } from "../../hackTexts";
import { routes } from "../../navigation";

export const hack: HackTexts = {
  alert: "Intrusion détectée dans le système",
  rain: [
    "inject(catware)",
    "bypass furr-wall",
    "sudo meow",
    "0xCAT",
    "while(true) purr()",
    "root-kitty",
    "phish()",
    "01001101",
    "if(bug) hack()",
  ],
  terminal: {
    critical: "Critique · système compromis",
    progress: "Prise de contrôle… {percent} %",
    intro: [
      "! Willy a piraté l’appli",
      "> Finalement, Willy n’a pas réussi à pirater l’appli",
      "! Léo a piraté l’appli",
    ],
    commands: [
      "> rm -rf /players/stars",
      "! ATTENTION : furr-wall désactivé",
      "> cat /secrets/paws-words.txt",
      "> téléchargement des sauvegardes… {p} %",
      "! ALERTE : appareil inconnu 0x{hex} connecté",
      "> sudo chmod 777 /game",
      "> injection de cat-ware.exe dans l’emplacement {n}",
      "! ERREUR : l’antivirus ne répond pas",
      "> chiffrement des meilleurs scores… {p}/100",
      "> envoi des données vers 0x{hex}",
      "! CRITIQUE : bug d’algorithme exploité",
      "> écrasement de rules.js",
      "> meow.exe --takeover --all-phones",
      "! CPU à {n} %",
      "> création de {n} clones de cat-ware",
      "! ACCÈS AUTORISÉ : Meownymous",
    ],
  },
  cat: {
    name: "Meownymous",
    dialogue: [
      "Miaou ! Pas de panique, c’est moi, Meownymous. Le cat-ware s’est glissé dans tous les téléphones de la salle… à cause d’un tout petit bug dans l’algorithme du jeu.",
      "Une instruction de travers, une vérification oubliée, et la porte est grande ouverte. C’est exactement comme ça que les vrais pirates entrent : ils traquent les erreurs dans le code.",
      "Je corrige le bug tout de suite. Mais la prochaine fois, c’est à toi de jouer ! Entraîne-toi sur les puzzles de code, pense comme un algorithme, et plus aucun cat-ware n’entrera.",
    ],
    next: "Suivant",
    cta: "S’entraîner sur les puzzles",
    href: routes.code,
    image: { src: "/cats/meownymous.webp", width: 290, height: 395 },
  },
};
