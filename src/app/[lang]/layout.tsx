import type { Metadata, Viewport } from "next";
import { HackOverlay } from "@/_components/hack/HackOverlay";
import { CloudAutoSync } from "@/_components/layout/CloudAutoSync";
import { LangProvider } from "@/_components/layout/LangProvider";
import { MotionProvider } from "@/_components/layout/MotionProvider";
import { ServiceWorker } from "@/_components/layout/ServiceWorker";
import { appColors } from "@/lib/appIcon";
import { locales } from "@/lib/i18n/config";
import { getLang } from "@/lib/i18n/lang";
import { texts } from "@/lib/i18n/texts";
import "../globals.css";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = texts[await getLang()];
  return {
    title: meta.site,
    description: meta.description,
    applicationName: meta.site,
    appleWebApp: {
      capable: true,
      title: meta.site,
      statusBarStyle: "default",
    },
    formatDetection: { telephone: false },
  };
}

export const viewport: Viewport = {
  themeColor: appColors.background,
};

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const lang = await getLang();

  return (
    <html lang={lang} data-scroll-behavior="smooth">
      <body className="min-h-svh">
        <LangProvider lang={lang}>
          <MotionProvider>
            {children}
            <HackOverlay texts={texts[lang].hack} />
          </MotionProvider>
          <ServiceWorker />
          <CloudAutoSync />
        </LangProvider>
      </body>
    </html>
  );
}
