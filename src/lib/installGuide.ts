import type { Platform } from "./platform";

export type InstallGuide = Record<Platform, { title: string; steps: string[] }>;
