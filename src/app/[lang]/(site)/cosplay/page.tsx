import { getTexts } from "@/lib/i18n/lang";
import { pageMetadata } from "@/lib/i18n/metadata";
import { routes } from "@/lib/navigation";
import { Wardrobe } from "./_components/Wardrobe";

export const generateMetadata = () => pageMetadata("cosplay", routes.cosplay);

export default async function CosplayPage() {
  const { cosplay } = await getTexts();

  return (
    <main className="dots min-h-svh px-4 pt-28 pb-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-center font-display text-4xl leading-tight tracking-wide sm:text-5xl lg:text-6xl">
          {cosplay.title}
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-center text-lg font-semibold text-ink">
          {cosplay.intro}
        </p>
        <Wardrobe texts={cosplay.wardrobe} />
      </div>
    </main>
  );
}
