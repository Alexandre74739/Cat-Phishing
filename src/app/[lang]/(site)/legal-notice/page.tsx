import { LegalPage } from "@/_components/layout/LegalPage";
import { getTexts } from "@/lib/i18n/lang";
import { pageMetadata } from "@/lib/i18n/metadata";
import { routes } from "@/lib/navigation";

export const generateMetadata = () =>
  pageMetadata("legalNotice", routes.legalNotice);

export default async function LegalNoticePage() {
  const { legalNotice } = await getTexts();

  return <LegalPage {...legalNotice} />;
}
