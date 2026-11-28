import type { InstallGuide } from "../../installGuide";

export const install: InstallGuide = {
  ios: {
    title: "Sur iPhone / iPad",
    steps: [
      "Touche le bouton Partager (le carré avec une flèche vers le haut).",
      "Choisis « Sur l’écran d’accueil ».",
      "Touche « Ajouter » : Cat-phishing est sur ton écran d’accueil !",
    ],
  },
  "safari-mac": {
    title: "Sur Safari (Mac)",
    steps: [
      "Ouvre le menu « Fichier ».",
      "Choisis « Ajouter au Dock ».",
      "Cat-phishing s’ouvre maintenant comme une vraie appli.",
    ],
  },
  "firefox-android": {
    title: "Sur Firefox (Android)",
    steps: [
      "Touche le menu ⋮ en haut à droite.",
      "Choisis « Installer » (ou « Ajouter à l’écran d’accueil »).",
    ],
  },
  samsung: {
    title: "Sur Samsung Internet",
    steps: [
      "Touche le menu ≡ en bas.",
      "Choisis « Ajouter la page à », puis « Écran d’accueil ».",
    ],
  },
  chromium: {
    title: "Sur Edge / Chrome",
    steps: [
      "Clique sur l’icône d’installation à droite de la barre d’adresse.",
      "Ou ouvre le menu ⋯ › Applications › « Installer Cat-phishing ».",
    ],
  },
  "firefox-windows": {
    title: "Sur Firefox (Windows)",
    steps: [
      "Clique sur l’icône « applications web » dans la barre d’adresse.",
      "Choisis « Ajouter à la barre des tâches » : Cat-phishing s’ouvre comme une appli et apparaît dans le menu Démarrer.",
      "Pas d’icône ? Mets Firefox à jour (version 143 ou plus). La version du Microsoft Store ne sait pas le faire : utilise plutôt le bouton Edge ci-dessous.",
    ],
  },
  "firefox-desktop": {
    title: "Sur Firefox (Mac / Linux)",
    steps: [
      "Pour l’instant, Firefox ne sait installer des applis que sur Windows.",
      "Sur Mac, ouvre Cat-phishing dans Safari (Fichier › Ajouter au Dock) ou Chrome.",
      "Sur Linux, ouvre-le dans Chrome ou Edge, puis clique sur « Installer l’appli ».",
    ],
  },
};
