import Image from "next/image";
import { routes } from "@/lib/navigation";
import { LangLink } from "./LangLink";

type LogoProps = { label: string; small?: boolean };

export function Logo({ label, small = false }: LogoProps) {
  return (
    <LangLink
      href={routes.home}
      aria-label={label}
      className="flex shrink-0 items-center rounded-xl select-none"
    >
      <Image
        src="/logo.png"
        alt=""
        width={960}
        height={409}
        preload={small}
        sizes={small ? "136px" : "240px"}
        className={`${small ? "h-14" : "h-24"} w-auto`}
      />
    </LangLink>
  );
}
