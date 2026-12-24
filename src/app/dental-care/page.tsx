import type { Metadata } from "next";
import { PageHero, CtaBand } from "@/components/ui/primitives";
import {
  CrownComparator,
  DentalFaq,
  DentalHeroVisual,
  DentalServicesSection,
  OralCancerCheck,
  RctStepper,
} from "@/components/dental/DentalSections";
import { FloatingIcons } from "@/components/ui/FloatingIcons";
import JsonLd from "@/components/ui/JsonLd";
import { breadcrumbJsonLd, faqJsonLd, pageMeta } from "@/lib/seo";
import { dentalFaqs } from "@/content/dental";

export const metadata: Metadata = pageMeta({
  title: "Dental Clinic in Latur – Dr. Meenakshi Kendre",
  description:
    "Multispeciality dental clinic at Gandhi Chauk, Latur: tooth-coloured fillings, crowns (metal, ceramic, zirconia, E-Max), dentures, rotary root canal, post & core, scaling, bleaching, implants, braces, impacted tooth surgery, kids' dentistry, gum treatment and oral cancer diagnosis.",
  path: "/dental-care",
  keywords: ["dentist Latur", "root canal Latur", "dental implant Latur", "braces Latur", "zirconia crown Latur", "दंतवैद्य लातूर"],
});

export default function DentalCarePage() {
  return (
    <>
      <JsonLd data={[breadcrumbJsonLd([{ name: "Dental Care", path: "/dental-care" }]), faqJsonLd(dentalFaqs)]} />
      <PageHero
        backdrop={<FloatingIcons kind="tooth" layout="hero" dark />}
        crumb={{ en: "Dental Care", mr: "दंत उपचार" }}
        eyebrow={{ en: "Multispeciality Dental Clinic · Dr. Meenakshi Kendre", mr: "मल्टिस्पेशालिटी डेंटल क्लिनिक · डॉ. मीनाक्षी केंद्रे" }}
        title={{ en: "Care that helps you smile with confidence", mr: "आत्मविश्वासाने हसण्यासाठी काळजी" }}
        subtitle={{
          en: "Fillings, crowns, root canals, implants, braces and more – fifteen dental services for children and adults, explained clearly before treatment begins.",
          mr: "फिलिंग, कॅप, रूट कॅनल, इम्प्लांट, ब्रेसेस आणि बरेच काही – मुले व प्रौढांसाठी पंधरा दंत सेवा, उपचारापूर्वी स्पष्टपणे समजावून.",
        }}
      >
        <DentalHeroVisual />
      </PageHero>
      <DentalServicesSection />
      <CrownComparator />
      <RctStepper />
      <OralCancerCheck />
      <DentalFaq />
      <CtaBand dept="dental" />
    </>
  );
}
