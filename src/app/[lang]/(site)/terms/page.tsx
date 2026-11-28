import { LegalPage } from "@/_components/layout/LegalPage";
import { getTexts } from "@/lib/i18n/lang";
import { pageMetadata } from "@/lib/i18n/metadata";
import { routes } from "@/lib/navigation";

export const generateMetadata = () => pageMetadata("terms", routes.terms);

export default async function TermsPage() {
  const { terms } = await getTexts();

  return <LegalPage {...terms} />;
}
