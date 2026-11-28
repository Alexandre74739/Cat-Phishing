import { PartyGame } from "@/_components/game/PartyGame";
import { getTexts } from "@/lib/i18n/lang";
import { pageMetadata } from "@/lib/i18n/metadata";
import { routes } from "@/lib/navigation";

export const generateMetadata = () => pageMetadata("play", routes.play);

export default async function PlayPage() {
  const { play } = await getTexts();

  return <PartyGame texts={play} />;
}
