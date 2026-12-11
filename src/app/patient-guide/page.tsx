import type { Metadata } from "next";
import { CtaBand, PageHero } from "@/components/ui/primitives";
import { PatientGuideContent } from "@/components/pages/PageContent";
import JsonLd from "@/components/ui/JsonLd";
import { breadcrumbJsonLd, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Patient Guide – Preparing for Your Visit & After-care Tips",
  description:
    "What to bring to your eye or dental appointment, everyday eye and dental care tips, and general after-care guidance after eye surgery or tooth extraction.",
  path: "/patient-guide",
  keywords: ["eye care tips", "dental care tips Marathi", "after tooth extraction care", "cataract surgery after care"],
});

export default function PatientGuidePage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Patient Guide", path: "/patient-guide" }])} />
      <PageHero
        crumb={{ en: "Patient Guide", mr: "रुग्ण मार्गदर्शक" }}
        eyebrow={{ en: "Patient education", mr: "रुग्ण शिक्षण" }}
        title={{ en: "Simple guidance for healthier eyes and teeth", mr: "निरोगी डोळे व दातांसाठी सोपे मार्गदर्शन" }}
        subtitle={{
          en: "Interactive checklists to help you prepare for a visit and care for yourself at home.",
          mr: "भेटीची तयारी व घरी स्वतःची काळजी घेण्यासाठी परस्परसंवादी तपासणी याद्या.",
        }}
      />
      <PatientGuideContent />
      <CtaBand />
    </>
  );
}
