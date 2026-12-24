import type { Metadata } from "next";
import { PageHero, CtaBand } from "@/components/ui/primitives";
import { EyeFaq, EyeMap, EyeServicesSection, OpticalMedical, SymptomNavigator } from "@/components/eye/EyeSections";
import { EyeHeroVisual } from "@/components/eye/EyeHeroVisual";
import { FloatingIcons } from "@/components/ui/FloatingIcons";
import JsonLd from "@/components/ui/JsonLd";
import { breadcrumbJsonLd, faqJsonLd, pageMeta } from "@/lib/seo";
import { eyeFaqs } from "@/content/eye";

export const metadata: Metadata = pageMeta({
  title: "Eye Clinic in Latur – Tejal Netralaya, Dr. Vishwanath Kendre",
  description:
    "Tejal Netralaya, Gandhi Chauk, Latur: computerised eye testing, contact lens clinic, cataract surgery, nasur (lacrimal sac) treatment, pterygium surgery, squint care, eye injury care and retina check-up, with an air-conditioned operation theatre.",
  path: "/eye-care",
  keywords: ["cataract surgery Latur", "eye specialist Latur", "squint treatment Latur", "retina check up Latur", "मोतीबिंदू शस्त्रक्रिया लातूर"],
});

export default function EyeCarePage() {
  return (
    <>
      <JsonLd data={[breadcrumbJsonLd([{ name: "Eye Care", path: "/eye-care" }]), faqJsonLd(eyeFaqs)]} />
      <PageHero
        backdrop={<FloatingIcons kind="eye" layout="hero" dark />}
        crumb={{ en: "Eye Care", mr: "नेत्र उपचार" }}
        eyebrow={{ en: "Tejal Netralaya · Dr. Vishwanath Kendre", mr: "तेजल नेत्रालय · डॉ. विश्वनाथ केंद्रे" }}
        title={{ en: "See the world clearly again", mr: "जग पुन्हा स्पष्ट पहा" }}
        subtitle={{
          en: "From a simple spectacle check to cataract surgery in our air-conditioned operation theatre, eye care at Kendre's is planned around you.",
          mr: "साध्या चष्म्याच्या तपासणीपासून वातानुकूलित ऑपरेशन थिएटरमधील मोतीबिंदू शस्त्रक्रियेपर्यंत, केंद्रे यांच्याकडे नेत्र उपचार तुमच्या गरजेनुसार नियोजित केले जातात.",
        }}
      >
        <EyeHeroVisual />
      </PageHero>
      <EyeServicesSection />
      <EyeMap />
      <SymptomNavigator />
      <OpticalMedical />
      <EyeFaq />
      <CtaBand dept="eye" />
    </>
  );
}
