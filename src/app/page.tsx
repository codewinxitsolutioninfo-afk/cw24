import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import {
  CareConstellation,
  DoctorsPreview,
  FacilitiesBento,
  Journey,
  ServiceMarquee,
  SplitClinics,
  VisitSection,
} from "@/components/home/Sections";
import { HomeFaq } from "@/components/home/HomeFaq";
import { CtaBand } from "@/components/ui/primitives";
import JsonLd from "@/components/ui/JsonLd";
import { faqJsonLd, pageMeta } from "@/lib/seo";
import { homeFaqs } from "@/content/common";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  ...pageMeta({
    title: "Eye Specialist & Dentist in Gandhi Chauk, Latur",
    description: site.description,
    path: "/",
  }),
  title: { absolute: `${site.name} | Eye Specialist & Dentist in Latur` },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqJsonLd(homeFaqs)} />
      <Hero />
      <ServiceMarquee />
      <SplitClinics />
      <CareConstellation />
      <Journey />
      <FacilitiesBento />
      <DoctorsPreview />
      <HomeFaq />
      <VisitSection />
      <CtaBand />
    </>
  );
}
