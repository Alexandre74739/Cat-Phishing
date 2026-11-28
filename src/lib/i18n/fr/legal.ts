import type { LegalTexts } from "@/_components/layout/LegalPage";
import { contactLink } from "../../contact";
import { routes } from "../../navigation";

const updated = "Dernière mise à jour : 28 novembre 2026";

export const legalNotice: LegalTexts = {
  title: "Mentions légales",
  updated,
  intro: "Qui fabrique Cat-phishing, et qui l’héberge.",
  sections: [
    {
      title: "Éditeur",
      paragraphs: [
        "Cat-phishing est un projet étudiant gratuit et non commercial.",
        "Directeur de la publication : Alexandre Perez.",
        "Équipe : Alexandre Perez, Sabry Cheribet, Lina Fil et Ambre Mercier-Dalmasso.",
      ],
      links: [contactLink],
    },
    {
      title: "Hébergement",
      paragraphs: [
        "Le site est hébergé par Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (vercel.com).",
        "Les sauvegardes en ligne sont stockées par MongoDB Atlas (MongoDB, Inc.) sur des serveurs situés dans l’Union européenne.",
      ],
    },
    {
      title: "Contenus et crédits",
      paragraphs: [
        "Le jeu, ses textes, ses chats et ses puzzles appartiennent à l’équipe Cat-phishing. Merci de ne pas les copier sans demander.",
        "Les avatars viennent d’OpenMoji, le projet d’emojis libres, sous licence CC BY-SA 4.0.",
      ],
      links: [
        { label: "openmoji.org", href: "https://openmoji.org" },
        {
          label: "Licence CC BY-SA 4.0",
          href: "https://creativecommons.org/licenses/by-sa/4.0/deed.fr",
        },
      ],
    },
    {
      title: "Pour en savoir plus",
      paragraphs: [
        "Comment nous traitons tes données et les règles de l’appli :",
      ],
      links: [
        { label: "Politique de confidentialité", href: routes.privacy },
        { label: "Conditions d’utilisation", href: routes.terms },
      ],
    },
  ],
};

export const privacy: LegalTexts = {
  title: "Politique de confidentialité",
  updated,
  intro:
    "On collecte le moins de choses possible. Pas d’e-mail, pas d’âge, pas de pub, pas de pisteurs. Voici tout, avec des mots simples.",
  sections: [
    {
      title: "Sur ton téléphone",
      paragraphs: [
        "Par défaut, tout reste sur ton appareil, dans le stockage du navigateur. Rien ne nous est envoyé.",
      ],
      items: [
        "Les noms ou pseudos des joueurs et leurs avatars",
        "Les étoiles, les badges et la carte au trésor",
        "La tenue de ton chat cube",
      ],
    },
    {
      title: "La sauvegarde en ligne (facultative)",
      paragraphs: [
        "Si tu choisis « Sauvegarder en ligne », nous gardons ta progression pour que tu la retrouves sur un autre appareil. Nous conservons :",
      ],
      items: [
        "Ton pseudo et ton avatar",
        "Ton code à 4 chiffres, brouillé (haché) pour que personne ne puisse le lire, pas même nous",
        "Tes étoiles, tes badges et la tenue de ton chat",
        "Des clés de connexion brouillées, pour que ton appareil reste connecté jusqu’à 180 jours",
        "Les dates de création et de dernière utilisation de ta sauvegarde, et les mauvais codes tentés (pour bloquer ceux qui devinent)",
      ],
    },
    {
      title: "Pourquoi nous les utilisons",
      paragraphs: [
        "Seulement pour faire tourner le jeu et la sauvegarde en ligne que tu as demandée. Nous ne vendons jamais tes données, ne les partageons pas et ne les utilisons pas pour de la pub.",
        "Si tu as moins de 15 ans, demande à un parent avant de créer une sauvegarde en ligne.",
      ],
    },
    {
      title: "Combien de temps nous les gardons",
      paragraphs: [
        "Une sauvegarde en ligne qui n’est pas utilisée pendant 12 mois est supprimée automatiquement.",
        "Tu peux la supprimer à tout moment : retire le joueur dans l’appli et coche « Supprimer aussi la sauvegarde en ligne ».",
        "Pour arrêter les robots, le serveur compte les requêtes par adresse Internet (IP). Ces compteurs sont supprimés en moins d’une heure.",
      ],
    },
    {
      title: "Où elles sont stockées",
      paragraphs: [
        "Les sauvegardes en ligne sont stockées par MongoDB Atlas, dans l’Union européenne.",
        "Le site est hébergé par Vercel, qui traite des données techniques comme ton adresse IP pour t’afficher les pages.",
      ],
    },
    {
      title: "Un cookie, pas de pisteurs",
      paragraphs: [
        "Nous utilisons un seul petit cookie, « lang », pour retenir la langue que tu as choisie. Pas de cookies publicitaires ou de suivi, pas de mesure d’audience. Les polices sont stockées sur notre propre serveur, donc aucun service extérieur ne voit ta visite.",
      ],
    },
    {
      title: "Tes droits",
      paragraphs: [
        "Tu peux demander à voir, corriger ou supprimer tes données, ou refuser qu’on les utilise. Écris-nous et nous répondrons sous un mois.",
        "Si tu penses que nous nous sommes trompés, tu peux contacter la CNIL, l’autorité française de protection des données (cnil.fr).",
      ],
      links: [contactLink],
    },
  ],
};

export const terms: LegalTexts = {
  title: "Conditions d’utilisation",
  updated,
  intro:
    "Les règles de la maison de l’appli. En utilisant Cat-phishing, tu les acceptes.",
  sections: [
    {
      title: "L’appli",
      paragraphs: [
        "Cat-phishing est une appli compagnon gratuite pour un jeu de cartes d’ambiance, pour les joueurs dès 12 ans. Il n’y a rien à acheter dans l’appli.",
      ],
    },
    {
      title: "Les pseudos",
      paragraphs: [
        "Choisis un pseudo, pas ton nom complet. Reste sympa : pas d’insultes, pas de haine, rien qui se fasse passer pour quelqu’un d’autre.",
        "Nous pouvons supprimer une sauvegarde en ligne dont le pseudo ne respecte pas ces règles.",
      ],
    },
    {
      title: "Ton code à 4 chiffres",
      paragraphs: [
        "Ton code déverrouille ta sauvegarde en ligne. Garde-le secret, comme un vrai mot de passe : ne le partage jamais, même avec un chat.",
        "Si quelqu’un essaie trop de mauvais codes, la sauvegarde est verrouillée un moment pour la protéger.",
      ],
    },
    {
      title: "Joue fair-play",
      paragraphs: ["Merci de ne pas :"],
      items: [
        "Essayer de casser, surcharger ou pirater l’appli ou son serveur",
        "Utiliser des robots ou des scripts pour créer des sauvegardes ou gagner des étoiles",
        "Utiliser la sauvegarde de quelqu’un d’autre sans sa permission",
      ],
    },
    {
      title: "Aucune garantie",
      paragraphs: [
        "Nous faisons de notre mieux pour que l’appli fonctionne, mais c’est un projet étudiant : elle peut avoir des bugs ou être hors ligne parfois. Ta progression sur l’appareil peut être perdue si tu effaces les données de ton navigateur.",
        "Nous pouvons modifier l’appli ou ces conditions à tout moment. La date en haut indique la dernière mise à jour.",
      ],
    },
    {
      title: "Des questions ?",
      paragraphs: [
        "Quelque chose ne va pas ou n’est pas clair ? Écris-nous. Tu peux aussi lire comment nous traitons tes données.",
      ],
      links: [
        contactLink,
        { label: "Politique de confidentialité", href: routes.privacy },
      ],
    },
  ],
};
