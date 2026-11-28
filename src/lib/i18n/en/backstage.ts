import type { ComponentProps } from "react";
import type { Backstage } from "@/app/[lang]/backstage/_components/Backstage";
import { routes } from "../../navigation";

export const backstage: ComponentProps<typeof Backstage>["texts"] = {
  title: "Backstage",
  locked: "Nothing to see here.",
  error: "Connection lost, try again.",
  phases: {
    off: "> status: all phones safe",
    hack: "> status: hack running",
    talk: "> status: Meownymous is talking",
  },
  hack: "Hack every phone",
  talk: "Meownymous talks",
  restore: "Restore the app",
  back: { label: "Back home", href: routes.home },
};
