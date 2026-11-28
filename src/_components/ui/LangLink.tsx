"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { useLang } from "@/hooks/useLang";
import { localizePath } from "@/lib/i18n/config";

type LangLinkProps = Omit<ComponentProps<typeof Link>, "href"> & {
  href: string;
};

export function LangLink({ href, ...props }: LangLinkProps) {
  return <Link href={localizePath(href, useLang())} {...props} />;
}
