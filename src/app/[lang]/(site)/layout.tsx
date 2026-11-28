import { Footer } from "@/_components/layout/Footer";
import { Header } from "@/_components/layout/Header";
import { getTexts } from "@/lib/i18n/lang";

export default async function SiteLayout({ children }: LayoutProps<"/[lang]">) {
  const { header, footer } = await getTexts();

  return (
    <>
      <Header {...header} />
      {children}
      <Footer {...footer} />
    </>
  );
}
