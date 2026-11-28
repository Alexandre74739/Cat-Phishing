import type { PlayerTexts } from "../../playerTexts";
import { routes } from "../../navigation";

export const player: PlayerTexts = {
  open: "Joueurs",
  close: "Fermer",
  back: "Retour",
  players: {
    title: "Qui joue ?",
    hint: "Touche un joueur pour voir ses options.",
    newPlayer: "Nouveau joueur",
    login: "J’ai déjà une sauvegarde en ligne",
    language: "Langue du site",
  },
  player: {
    starsLine: "{stars} étoiles",
    playing: "en train de jouer",
    play: "Jouer avec {name}",
    edit: "Changer le nom ou l’avatar",
    remove: "Retirer de cet appareil",
  },
  form: {
    newTitle: "Nouveau joueur",
    editTitle: "Modifier le joueur",
    name: "Nom",
    namePlaceholder: "noob38",
    avatar: "Avatar",
    create: "Créer le joueur",
    save: "Enregistrer",
  },
  cloud: {
    title: "Sauvegarde en ligne",
    intro:
      "Garde tes étoiles en sécurité et retrouve-les sur un autre téléphone.",
    start: "Sauvegarder en ligne",
    account: "Compte : {pseudo}",
    status: {
      off: "Pas encore synchronisé.",
      syncing: "Synchronisation…",
      ok: "Synchronisé !",
      offline: "Hors ligne : on synchronisera plus tard.",
      error: "La synchronisation a échoué, réessaie.",
    },
    sync: "Synchroniser",
    logout: "Déconnexion",
    backstage: { label: "Coulisses", href: routes.backstage },
  },
  account: {
    createTitle: "Sauvegarder en ligne",
    loginTitle: "Retrouver ma sauvegarde",
    pseudo: "Pseudo",
    pseudoPlaceholder: "noob38",
    pseudoHint: "Un pseudo, jamais ton vrai nom complet.",
    code: "Code secret",
    codeHint:
      "4 chiffres. Pas le code de ton téléphone ni de ta carte bancaire !",
    codeProgress: "Code : {count} chiffres sur {total}",
    erase: "Effacer le dernier chiffre",
    clear: "Effacer le code",
    create: "Créer ma sauvegarde",
    login: "Se connecter",
    errors: {
      badPseudo: "3 à 16 lettres, chiffres, espaces, - ou _.",
      badCode: "Mauvais code.",
      taken: "Ce pseudo est déjà pris. Essaie un autre !",
      unknown: "Aucune sauvegarde avec ce pseudo.",
      locked: "Trop d’essais. Attends {minutes} min.",
      auth: "Reconnecte-toi, s’il te plaît.",
      tooMany: "Doucement ! Réessaie dans un instant.",
      offline: "Pas de connexion Internet.",
      unavailable:
        "La sauvegarde en ligne n’est pas disponible pour le moment.",
      server: "Quelque chose s’est mal passé. Réessaie.",
    },
    codeLeft: "Mauvais code. Encore {left} essais.",
  },
  remove: {
    title: "Retirer {name} ?",
    text: "Ses étoiles sur ce téléphone seront effacées.",
    device: "Retirer de ce téléphone",
    everywhere: "Supprimer aussi la sauvegarde en ligne",
    cancel: "Annuler",
  },
};
