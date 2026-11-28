import { LegalPage } from "@/_components/layout/LegalPage";
import { getTexts } from "@/lib/i18n/lang";
import { pageMetadata } from "@/lib/i18n/metadata";
import { routes } from "@/lib/navigation";

export const generateMetadata = () => pageMetadata("privacy", routes.privacy);

export default async function PrivacyPage() {
  const { privacy } = await getTexts();

  return <LegalPage {...privacy} />;
}
