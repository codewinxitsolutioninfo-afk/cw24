import type { Metadata } from "next";
import { CtaBand, PageHero } from "@/components/ui/primitives";
import { DoctorsContent } from "@/components/pages/PageContent";
import JsonLd from "@/components/ui/JsonLd";
import { breadcrumbJsonLd, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Our Doctors – Dr. Vishwanath Kendre & Dr. Meenakshi Kendre",
  description:
    "Meet Dr. Vishwanath Kendre, eye specialist at Tejal Netralaya, and Dr. Meenakshi Kendre of the multispeciality dental clinic at Gandhi Chauk, Latur.",
  path: "/doctors",
  keywords: ["Dr Vishwanath Kendre eye specialist", "Dr Meenakshi Kendre dentist", "डॉ. विश्वनाथ केंद्रे", "डॉ. मीनाक्षी केंद्रे"],
});

export default function DoctorsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Doctors", path: "/doctors" }])} />
      <PageHero
        crumb={{ en: "Doctors", mr: "डॉक्टर" }}
        eyebrow={{ en: "Meet the doctors", mr: "आमचे डॉक्टर" }}
        title={{ en: "The people behind your care", mr: "तुमच्या उपचारांमागील व्यक्ती" }}
        subtitle={{
          en: "An eye specialist and a dental surgeon, practising side by side so families can look after their eyes and teeth in one place.",
          mr: "एक नेत्र तज्ञ व एक दंत चिकित्सक, एकाच ठिकाणी, जेणेकरून कुटुंबांना डोळे व दातांची काळजी एकत्र घेता येईल.",
        }}
      />
      <DoctorsContent />
      <CtaBand />
    </>
  );
}
