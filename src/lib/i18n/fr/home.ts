import type { HomeTexts } from "../en/home";
import { routes } from "../../navigation";
import { print } from "./print";

export const home: HomeTexts = {
  hero: {
    title: "Gare au",
    highlight: "cat-phishing !",
    description:
      "Le jeu de cartes d’ambiance où des chats se refilent un virus autour de la table. Un seul téléphone, zéro répit, et des puzzles de code que tu voudras refaire.",
    actions: [
      {
        label: "Jouer",
        href: routes.play,
        variant: "orange",
        icon: "next",
        iconSide: "end",
      },
      {
        label: "Coder",
        href: routes.code,
        variant: "mint",
        icon: "code",
      },
    ],
    highlights: ["Dès 12 ans", "Un seul téléphone", "Puzzles de code"],
    video: {
      src: "/cat-phishing-trailer.mp4",
      label: "Bande-annonce de Cat-phishing",
    },
  },
  reveal: {
    id: "intro",
    text: "Six chats dans ta main. Un virus sur le téléphone. Pose tes cartes vite, refile le virus, et prie pour ne pas l’avoir quand quelqu’un se trompe !",
    keywords: ["chats", "virus", "vite", "trompe"],
    badge: "Message décrypté !",
  },
  about: {
    id: "about",
    title: "À propos de Cat-phishing",
    rows: [
      {
        title: "Un téléphone, un virus, zéro répit",
        description:
          "Chacun commence avec six chats colorés : Feline-system, Script Kitty, Root-kitty, Trojan Cat, Stalker-cat et Meownymous. Le virus n’existe pas sur papier, il vit seulement dans l’appli, au-dessus des cartes de quelqu’un. Réussis à poser un de tes chats et tu peux envoyer le virus à un autre joueur. Mais attention : quand quelqu’un se trompe, il perd, et celui qui tient le virus aussi.",
        highlights: [
          "6 cartes chat et 2 cartes action par joueur",
          "Le virus vit seulement dans l’appli",
          "Un téléphone qui passe de main en main",
          "Une erreur coûte cher, à toi et au porteur du virus",
        ],
        action: {
          label: "Jouer",
          href: routes.play,
          variant: "orange",
          icon: "next",
          iconSide: "end",
        },
        illustration: "play",
      },
      {
        title: "Pensé pour toute la table",
        description:
          "Cat-phishing est fait pour les joueurs dès 12 ans : amis, famille ou camarades de classe. Un seul téléphone est posé au milieu de la table et passe de main en main, personne n’a besoin du sien. On te demande juste un pseudo, et tes données restent en Europe.",
        highlights: [
          "Juste un pseudo, pas d’e-mail",
          "Pas de pub, pas de pisteurs",
          "Données stockées en Europe",
          "Marche avec un seul téléphone",
        ],
        illustration: "safe",
      },
      {
        title: "Code ton chat cube",
        description:
          "Assemble des blocs de code pour guider un chat en forme de cube dans des puzzles en 3D. Chaque niveau est un petit défi : prévois tes mouvements, lance le programme et regarde ton chat suivre ton code pas à pas. Raté ? Corrige ton programme et réessaie jusqu’à ce que ton chat y arrive.",
        highlights: [
          "Des blocs de code à glisser-déposer",
          "Des mondes en 3D",
          "Des niveaux de plus en plus corsés",
          "Pense comme un vrai programmeur",
        ],
        action: {
          label: "Coder",
          href: routes.code,
          variant: "mint",
          icon: "code",
        },
        illustration: "code",
      },
    ],
  },
  deck: {
    id: "game",
    title:
      "Un jeu de cartes d’ambiance où le téléphone gère le virus et tes mains font le reste",
    intro:
      "Cat-phishing est d’abord un vrai jeu de cartes. Distribue les chats, pose le téléphone au milieu de la table et prépare-toi à crier. L’appli surveille le virus, tout le reste se passe avec tes cartes, tes yeux et tes réflexes.",
    actions: [
      {
        label: "Lancer une partie",
        href: routes.play,
        variant: "orange",
        icon: "play",
      },
      {
        label: "Coder",
        href: routes.code,
        variant: "mint",
        icon: "code",
      },
    ],
    tiles: [
      {
        eyebrow: "Dans ta main",
        title: "Six chats dans chaque main",
        description:
          "Chaque joueur reçoit un paquet de sa couleur avec les six mêmes chats : Feline-system, Script Kitty, Root-kitty, Trojan Cat, Stalker-cat et Meownymous. Chacun a sa couleur et son caractère. Apprends-les par cœur : quand la partie s’accélère, il faudra repérer le bon chat en un éclair et le poser sans réfléchir.",
        stat: "×6",
        size: "large",
        color: "orange-soft",
        icon: "cats",
        visual: {
          kind: "fan",
          cards: [
            { card: "feline-system", name: "Feline-system" },
            { card: "script-kitty", name: "Script Kitty" },
            { card: "root-kitty", name: "Root-kitty" },
            { card: "trojan-cat", name: "Trojan Cat" },
            { card: "stalker-cat", name: "Stalker-cat" },
            { card: "meownymous", name: "Meownymous" },
          ],
        },
      },
      {
        eyebrow: "Ta bouée de sauvetage",
        title: "Paws-word",
        description:
          "La carte que tout le monde veut garder. Quelqu’un tente un Claw-jacking ou un Spy-cat sur toi ? Paws-word ! Le virus arrive vers toi ? Paws-word ! Pose-la sur la table et l’attaque est bloquée.",
        size: "tall",
        color: "mint",
        icon: "nope",
        visual: {
          kind: "card",
          card: "paws-word",
          name: "Paws-word",
          caption: "Bloque un hack ou le virus",
        },
      },
      {
        eyebrow: "Cartes cat-astrophe",
        title: "Deux tours dans ton sac",
        description:
          "En plus de tes chats, tu as deux cartes cat-astrophe. Joue-les au bon moment pour retourner la partie.",
        stat: "×2",
        size: "small",
        color: "lilac",
        icon: "action",
        visual: {
          kind: "fan",
          cards: [
            { card: "furr-wall", name: "Furr-wall" },
            { card: "paws-word", name: "Paws-word" },
            { card: "claw-jacking", name: "Claw-jacking" },
            { card: "spy-cat", name: "Spy-cat" },
          ],
        },
      },
      {
        eyebrow: "Sur le téléphone",
        title: "Le cat-ware vit dans l’appli",
        description:
          "Le cat-ware n’est jamais dans ta main : le téléphone au milieu de la table montre qui est infecté. Tu gagnes une course en le tenant ? Touche un autre joueur pour le lui refiler, et savoure la panique.",
        size: "wide",
        color: "action-soft",
        icon: "phone",
        visual: {
          kind: "card",
          card: "cat-ware",
          name: "Cat-ware",
          caption: "Seulement sur le téléphone",
        },
      },
    ],
  },
  banner: {
    id: "ready",
    title: "Prêt à refiler le",
    highlight: "virus ?",
    text: "Prends tes cartes, rassemble tes amis et pose un téléphone au milieu de la table. Tapez vos pseudos, découvrez qui reçoit le virus en premier et commencez à poser vos chats. Sans inscription, sans téléchargement : la première partie démarre en quelques secondes !",
    print,
  },
  demo: {
    id: "puzzles",
    title: "Écris ton tout premier programme, ici même, en moins d’une minute",
    intro:
      "Le chat veut atteindre le coffre au trésor. Ajoute des blocs « avancer », appuie sur Lancer, et corrige ton code si besoin. Sans inscription, sans installation : juste toi, quelques blocs et un chat très motivé.",
    texts: {
      world: {
        label:
          "Le chat cube sur un chemin de données, avec un coffre au trésor au bout",
        show2d: "Vue 2D",
        show3d: "Vue 3D",
      },
      program: {
        title: "Mon programme",
        clear: "Effacer",
        start: "quand je lance",
        forward: "avancer",
        add: "+ avancer",
        run: "Lancer",
      },
      messages: {
        empty: "Ajoute des blocs « avancer », puis appuie sur Lancer !",
        idle: "Appuie sur Lancer pour voir le chat bouger !",
        running: "C’est parti…",
        short: "Presque ! Le chat n’a pas atteint le coffre. Ajoute un bloc.",
        far: "Oups, trop loin : le chat a foncé dans le pare-feu ! Enlève un bloc.",
      },
      win: {
        title: "Accès autorisé !",
        text: "Tu viens d’écrire ton tout premier programme. Prêt pour les vrais puzzles ?",
        stars: "3 étoiles sur 3",
        replay: "Rejouer",
        next: { label: "Voir tous les puzzles", href: routes.code },
      },
    },
  },
  faq: {
    id: "faq",
    title: "Des questions ? On a les réponses",
    intro:
      "Tout ce qu’il faut savoir avant que le virus atterrisse entre tes mains. Encore bloqué ? Demande au chat… ou lance une partie !",
    items: [
      {
        question: "Chaque joueur a-t-il besoin d’un téléphone ?",
        answer:
          "Non ! Un seul téléphone est posé au milieu de la table et passe de main en main. Il montre qui tient le virus et permet de le refiler.",
      },
      {
        question: "Comment me débarrasser du virus ?",
        answer:
          "Pose une de tes cartes chat. Une fois que c’est fait, tu peux envoyer le virus à un autre joueur sur le téléphone. Tu as une carte Paws-word ? Utilise-la pour bloquer le virus quand il arrive vers toi.",
      },
      {
        question: "Que se passe-t-il quand quelqu’un se trompe ?",
        answer:
          "Il perd, et le joueur qui tient le virus aussi. Alors garde les yeux ouverts, même quand ce n’est pas ton tour !",
      },
      {
        question: "Faut-il savoir coder ?",
        answer:
          "Pas du tout. Tu assembles des blocs, tu appuies sur Lancer et tu regardes le chat suivre ton programme. Les niveaux commencent facile et se corsent petit à petit.",
      },
      {
        question: "Faut-il un compte ?",
        answer:
          "Il te faut juste un pseudo. Pas d’e-mail, pas de pub, pas de pisteurs, et tes données restent en Europe.",
      },
    ],
    action: {
      label: "Jouer",
      href: routes.play,
      variant: "orange",
      icon: "next",
      iconSide: "end",
    },
  },
};
