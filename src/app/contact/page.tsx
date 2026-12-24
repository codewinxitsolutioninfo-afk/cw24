import type { Metadata } from "next";
import { PageHero } from "@/components/ui/primitives";
import { ContactContent } from "@/components/pages/PageContent";
import JsonLd from "@/components/ui/JsonLd";
import { breadcrumbJsonLd, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Contact & Appointments – Gandhi Chauk, Latur",
  description:
    "Contact Kendre's Eye & Dental Clinic, Gandhi Chauk, Latur. Eye clinic: 02382-242477, 9404597240. Dental clinic: 9404597239. Request an appointment on WhatsApp and get directions.",
  path: "/contact",
  keywords: ["Kendre clinic phone number", "Tejal Netralaya contact", "dentist appointment Latur"],
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Contact", path: "/contact" }])} />
      <PageHero
        crumb={{ en: "Contact", mr: "संपर्क" }}
        eyebrow={{ en: "Get in touch", mr: "संपर्क साधा" }}
        title={{ en: "We're a call away", mr: "आम्ही एका फोनच्या अंतरावर" }}
        subtitle={{
          en: "Call, WhatsApp or send an appointment request. Find us at Gandhi Chauk, Latur.",
          mr: "फोन करा, व्हॉट्सअॅप करा किंवा अपॉइंटमेंटची विनंती पाठवा. आम्ही गांधी चौक, लातूर येथे आहोत.",
        }}
      />
      <ContactContent />
    </>
  );
}
