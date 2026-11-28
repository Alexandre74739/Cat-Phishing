import type { Localized } from "./config";
import * as en from "./en";
import * as fr from "./fr";

export type Texts = typeof en;

export const texts: Localized<Texts> = { en, fr };
