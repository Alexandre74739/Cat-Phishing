import { getTexts } from "@/lib/i18n/lang";
import { pageMetadata } from "@/lib/i18n/metadata";
import { routes } from "@/lib/navigation";
import { About } from "./_sections/About";
import { Banner } from "./_sections/Banner";
import { Deck } from "./_sections/Deck";
import { Demo } from "./_sections/Demo";
import { Faq } from "./_sections/Faq";
import { Hero } from "./_sections/Hero";
import { Reveal } from "./_sections/Reveal";

export const generateMetadata = () => pageMetadata("home", routes.home);

export default async function Home() {
  const { home } = await getTexts();

  return (
    <main>
      <Hero {...home.hero} />
      <Reveal {...home.reveal} />
      <About {...home.about} />
      <Deck {...home.deck} />
      <Banner {...home.banner} />
      <Demo {...home.demo} />
      <Faq {...home.faq} />
    </main>
  );
}
