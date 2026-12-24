import type { Metadata } from "next";
import { CtaBand, PageHero } from "@/components/ui/primitives";
import { FacilitiesContent } from "@/components/pages/PageContent";
import JsonLd from "@/components/ui/JsonLd";
import { breadcrumbJsonLd, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Facilities – AC Operation Theatre, Optical & Medical Shop",
  description:
    "Facilities at Kendre's Eye & Dental Clinic, Latur: air-conditioned operation theatre, computerised eye testing, contact lens clinic, optical shop, medical shop, rotary endodontics with apex locator and ultrasonic scaling.",
  path: "/facilities",
  keywords: ["eye operation theatre Latur", "optical shop Gandhi Chauk", "medical shop Latur clinic"],
});

export default function FacilitiesPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Facilities", path: "/facilities" }])} />
      <PageHero
        crumb={{ en: "Facilities", mr: "सुविधा" }}
        eyebrow={{ en: "Infrastructure", mr: "सुविधा व साधने" }}
        title={{ en: "Equipped for everyday and surgical care", mr: "दैनंदिन व शस्त्रक्रिया उपचारांसाठी सुसज्ज" }}
        subtitle={{
          en: "An air-conditioned operation theatre, diagnostic equipment, and an optical and medical shop on the same premises.",
          mr: "वातानुकूलित ऑपरेशन थिएटर, तपासणी साधने आणि त्याच ठिकाणी ऑप्टिकल व मेडिकल शॉप.",
        }}
      />
      <FacilitiesContent />
      <CtaBand />
    </>
  );
}
