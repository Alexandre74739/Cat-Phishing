import { Footer } from "@/_components/layout/Footer";
import { Header } from "@/_components/layout/Header";
import { getTexts } from "@/lib/i18n/lang";
import { LostScene } from "./_components/LostScene";

export async function generateMetadata() {
  const { meta } = await getTexts();
  return { title: `${meta.notFound.title} · ${meta.site}` };
}

export default async function NotFound() {
  const { header, footer, lost } = await getTexts();

  return (
    <>
      <Header {...header} />
      <LostScene texts={lost} />
      <Footer {...footer} />
    </>
  );
}
