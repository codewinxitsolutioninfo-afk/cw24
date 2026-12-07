import { setRequestLocale } from "next-intl/server";
import { useTranslations } from "next-intl";
import { use } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Journey from "@/components/Journey";
import Doctors from "@/components/Doctors";
import Visit from "@/components/Visit";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";

export default function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations();
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded focus:bg-navy focus:px-4 focus:py-2 focus:text-ivory">{t("skip")}</a>
      <Header />
      <main id="main">
        <Hero />
        <Services />
        <Journey />
        <Doctors />
        <Visit />
      </main>
      <Footer />
      <JsonLd locale={locale} />
    </>
  );
}
