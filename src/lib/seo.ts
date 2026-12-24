import type { Metadata } from "next";
import { SITE_URL, clinics, site } from "./site";
import { eyeServices } from "@/content/eye";
import { dentalServices } from "@/content/dental";
import type { L } from "./site";

export const baseKeywords = [
  "Kendre Eye and Dental Clinic",
  "eye clinic Latur",
  "dental clinic Latur",
  "Tejal Netralaya Latur",
  "Dr Vishwanath Kendre",
  "Dr Meenakshi Kendre",
  "Gandhi Chauk Latur clinic",
  "डोळ्यांचा दवाखाना लातूर",
  "दातांचा दवाखाना लातूर",
];

export function pageMeta({
  title,
  description,
  path,
  keywords = [],
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}): Metadata {
  const url = `${SITE_URL}${path}`;
  return {
    title,
    description,
    keywords: [...keywords, ...baseKeywords],
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url,
      title: `${title} | ${site.name}`,
      description,
      siteName: site.name,
      locale: "en_IN",
      alternateLocale: ["mr_IN"],
      images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: site.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${site.name}`,
      description,
      images: ["/images/og.jpg"],
    },
  };
}

const address = {
  "@type": "PostalAddress",
  streetAddress: site.address.street,
  addressLocality: site.address.locality,
  addressRegion: site.address.region,
  postalCode: site.address.postalCode,
  addressCountry: site.address.country,
};

export function clinicJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["MedicalClinic", "LocalBusiness"],
        "@id": `${SITE_URL}/#clinic`,
        name: site.name,
        alternateName: site.nameMr,
        url: SITE_URL,
        logo: `${SITE_URL}/images/logo-full.png`,
        image: `${SITE_URL}/images/og.jpg`,
        description: site.description,
        slogan: site.tagline.en,
        telephone: "+91-2382-242477",
        address,
        hasMap: site.mapsUrl,
        areaServed: { "@type": "City", name: "Latur" },
        medicalSpecialty: ["Optometric", "Dentistry"],
        department: [{ "@id": `${SITE_URL}/eye-care#clinic` }, { "@id": `${SITE_URL}/dental-care#clinic` }],
      },
      {
        "@type": ["MedicalClinic", "Optician"],
        "@id": `${SITE_URL}/eye-care#clinic`,
        name: "Tejal Netralaya – Kendre's Eye Clinic",
        url: `${SITE_URL}/eye-care`,
        telephone: ["+91-2382-242477", `+91-${clinics.eye.mobile}`],
        address,
        medicalSpecialty: "Optometric",
        availableService: eyeServices.map((s) => ({ "@type": "MedicalProcedure", name: s.title.en, description: s.short.en })),
        employee: { "@id": `${SITE_URL}/doctors#vishwanath-kendre` },
      },
      {
        "@type": "Dentist",
        "@id": `${SITE_URL}/dental-care#clinic`,
        name: "Kendre's Multispeciality Dental Clinic",
        url: `${SITE_URL}/dental-care`,
        telephone: `+91-${clinics.dental.mobile}`,
        address,
        availableService: dentalServices.map((s) => ({ "@type": "MedicalProcedure", name: s.title.en, description: s.short.en })),
        employee: { "@id": `${SITE_URL}/doctors#meenakshi-kendre` },
      },
      {
        "@type": "Physician",
        "@id": `${SITE_URL}/doctors#vishwanath-kendre`,
        name: clinics.eye.doctor.en,
        jobTitle: clinics.eye.role.en,
        worksFor: { "@id": `${SITE_URL}/eye-care#clinic` },
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/doctors#meenakshi-kendre`,
        name: clinics.dental.doctor.en,
        jobTitle: clinics.dental.role.en,
        worksFor: { "@id": `${SITE_URL}/dental-care#clinic` },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: site.name,
        inLanguage: ["en-IN", "mr-IN"],
        publisher: { "@id": `${SITE_URL}/#clinic` },
      },
    ],
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE_URL}${it.path}`,
    })),
  };
}

export function faqJsonLd(faqs: { q: L; a: L }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q.en,
      acceptedAnswer: { "@type": "Answer", text: f.a.en },
    })),
  };
}
