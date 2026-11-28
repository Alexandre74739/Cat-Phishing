import { getTexts } from "@/lib/i18n/lang";
import { pageMetadata } from "@/lib/i18n/metadata";
import { routes } from "@/lib/navigation";
import { Backstage } from "./_components/Backstage";

export const generateMetadata = () =>
  pageMetadata("backstage", routes.backstage, {
    robots: { index: false, follow: false },
  });

export default async function BackstagePage() {
  const { backstage } = await getTexts();

  return <Backstage texts={backstage} />;
}
