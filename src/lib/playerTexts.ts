import type { CloudErrorCode } from "./cloud";
import type { SyncStatus } from "./cloudSync";

export type PlayerTexts = {
  open: string;
  close: string;
  back: string;
  players: {
    title: string;
    hint: string;
    newPlayer: string;
    login: string;
    language: string;
  };
  player: {
    starsLine: string;
    playing: string;
    play: string;
    edit: string;
    remove: string;
  };
  form: {
    newTitle: string;
    editTitle: string;
    name: string;
    namePlaceholder: string;
    avatar: string;
    create: string;
    save: string;
  };
  cloud: {
    title: string;
    intro: string;
    start: string;
    account: string;
    status: Record<SyncStatus, string>;
    sync: string;
    logout: string;
    backstage: { label: string; href: string };
  };
  account: {
    createTitle: string;
    loginTitle: string;
    pseudo: string;
    pseudoPlaceholder: string;
    pseudoHint: string;
    code: string;
    codeHint: string;
    codeProgress: string;
    erase: string;
    clear: string;
    create: string;
    login: string;
    errors: Record<CloudErrorCode, string>;
    codeLeft: string;
  };
  remove: {
    title: string;
    text: string;
    device: string;
    everywhere: string;
    cancel: string;
  };
};
