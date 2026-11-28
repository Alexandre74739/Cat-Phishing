"use client";

import { usePathname } from "next/navigation";
import { useContext } from "react";
import { LangContext } from "@/_components/layout/LangProvider";
import { stripLocale } from "@/lib/i18n/config";

export const useLang = () => useContext(LangContext);

export const useLocalPathname = () => stripLocale(usePathname());
