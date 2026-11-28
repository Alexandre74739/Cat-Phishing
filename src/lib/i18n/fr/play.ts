import type { PartyTexts } from "@/_components/game/types";
import { print } from "./print";

export const play: PartyTexts = {
  rules: {
    title: "Comment jouer",
    step: "Étape {current} sur {total}",
    prev: "Règle précédente",
    next: "Suivant",
    skip: "Passer",
    start: "Installer les joueurs",
    resume: "Retour à la partie",
    slides: [
      {
        icon: "setup",
        eyebrow: "Mise en place · 2 min",
        title: "Distribue les cartes",
        visual: {
          kind: "families",
          cards: [
            { card: "feline-system", name: "Feline-system" },
            { card: "script-kitty", name: "Script Kitty" },
            { card: "root-kitty", name: "Root-kitty" },
            { card: "trojan-cat", name: "Trojan Cat" },
            { card: "stalker-cat", name: "Stalker-cat" },
            { card: "meownymous", name: "Meownymous" },
          ],
        },
        points: [
          "De 3 à 6 joueurs.",
          "Chaque joueur reçoit les 6 cartes Chat d’une couleur, face cachée.",
          "Mélange les cartes Cat-astrophe et donnes-en 2 à chaque joueur. Gardez-les secrètes !",
        ],
      },
      {
        icon: "call",
        eyebrow: "Ton tour",
        title: "Pose et annonce",
        visual: { kind: "deck", caption: "La pile du centre" },
        points: [
          "Pose 1 carte Chat face visible sur la pile du centre et annonce une famille : « Je demande Meownymous ! »",
          "Tous les autres foncent : le premier à taper une carte correspondante gagne.",
          "Trop lent ? Reprends ta carte. Le plus rapide annonce ensuite.",
        ],
      },
      {
        icon: "catware",
        eyebrow: "La bombe numérique",
        title: "Refile le cat-ware",
        visual: {
          kind: "card",
          card: "cat-ware",
          caption: "Seulement sur le téléphone",
        },
        points: [
          "Le cat-ware vit seulement sur ce téléphone : tout le monde voit qui le tient.",
          "Tu gagnes une course en le tenant ? Tu peux le refiler à un joueur qui n’a pas posé de carte ce tour-ci.",
        ],
      },
      {
        icon: "breach",
        eyebrow: "Explosion !",
        title: "Faille de sécurité",
        points: [
          "Tu annonces une famille que personne n’a ? Tu es éliminé !",
          "Au même moment, le cat-ware explose sur celui qui le tient. Pas de Furr-wall ? Éliminé aussi !",
          "L’appli donne le cat-ware à un survivant au hasard. Le joueur à gauche de celui qui a annoncé joue ensuite.",
        ],
      },
      {
        icon: "cards",
        eyebrow: "Cartes Cat-astrophe",
        title: "Tes armes secrètes",
        visual: {
          kind: "actions",
          cards: [
            {
              card: "furr-wall",
              name: "Furr-wall",
              effect: "Bloque l’explosion quand le cat-ware saute sur toi.",
            },
            {
              card: "paws-word",
              name: "Paws-word",
              effect:
                "À tout moment : annule un Claw-jacking, un Spy-cat ou un cat-ware envoyé vers toi.",
            },
            {
              card: "claw-jacking",
              name: "Claw-jacking",
              effect: "À ton tour : vole 1 carte au hasard à un joueur.",
            },
            {
              card: "spy-cat",
              name: "Spy-cat",
              effect: "À ton tour : regarde en secret la main d’un joueur.",
            },
          ],
        },
        points: ["Les cartes utilisées vont sur une défausse à part."],
      },
      {
        icon: "win",
        eyebrow: "Victoire",
        title: "Comment gagner",
        points: [
          "Victoire rapide : sois le premier à te débarrasser de toutes tes cartes Chat.",
          "Victoire de survie : sois le dernier joueur encore sur le réseau.",
        ],
      },
    ],
  },
  setup: {
    title: "Qui joue ?",
    seats:
      "De 3 à 6 joueurs. Touche un ? pour les ajouter dans le sens des aiguilles d’une montre, dans l’ordre où vous êtes assis autour de la table.",
    addTitle: "Nouveau joueur",
    seat: "Place {count}, sens horaire",
    close: "Fermer",
    name: "Pseudo",
    namePlaceholder: "Pseudo, par ex. Maya",
    add: "Ajouter",
    cancel: "Annuler",
    remove: "Retirer {name}",
    empty: "Pas encore de joueurs : ajoute le premier !",
    needMore: "Encore {count} pour commencer",
    start: "Commencer",
    rules: "Voir les règles",
  },
  print,
  side: {
    title: "Joueurs",
    open: "Joueurs ({count})",
    close: "Fermer la liste des joueurs",
  },
  table: {
    label: "Joueurs autour de la table",
    holder: "Tient le cat-ware",
    first: "Joue en premier",
    empty: "Ajouter un joueur",
  },
  toolbar: { rules: "Règles", newGame: "Nouvelle partie" },
  cards: {
    catware: "Cat-ware",
    zoom: "Voir la carte cat-ware",
    close: "Fermer",
    heldBy: "Tenu par {name}",
    points: [
      "Il vit seulement sur ce téléphone : tout le monde voit qui le tient.",
      "Quelqu’un annonce une famille que personne n’a ? Il explose sur celui qui le tient.",
      "Une Furr-wall bloque l’explosion.",
      "Gagne une course en le tenant pour le refiler.",
    ],
  },
  draw: {
    title: "Analyse du réseau…",
    alert: "Virus détecté !",
    holder: "{name} reçoit le cat-ware !",
    holderHint: "Gagne une course pour le refiler.",
  },
  give: {
    title: "{name} a le cat-ware !",
    text: "Tu as gagné une course ? Touche un joueur pour le lui donner.",
    sent: "{from} a envoyé le cat-ware à {to} !",
    blockHint: "Tu as une carte Paws-word ? Bloque-le !",
    block: "Paws-word !",
    done: "Continuer",
  },
};
