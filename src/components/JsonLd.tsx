import { clinic, days } from "@/config/clinic";

const dayName = { mon: "Monday", tue: "Tuesday", wed: "Wednesday", thu: "Thursday", fri: "Friday", sat: "Saturday", sun: "Sunday" } as const;

/** Structured data: facts only. No ratings/reviews (not permitted for medical advertising in India). */
export default function JsonLd({ locale }: { locale: string }) {
  const a = clinic.address;
  const data = {
    "@context": "https://schema.org",
    "@type": ["MedicalClinic", "Dentist"],
    name: clinic.name,
    url: `${clinic.url}/${locale}`,
    logo: `${clinic.url}/logo.png`,
    image: `${clinic.url}/og.png`,
    telephone: clinic.phone,
    ...(clinic.email ? { email: clinic.email } : {}),
    address: { "@type": "PostalAddress", streetAddress: `${a.street}, ${a.locality}`, addressLocality: a.city, addressRegion: a.state, postalCode: a.postalCode, addressCountry: a.country },
    geo: { "@type": "GeoCoordinates", latitude: clinic.geo.lat, longitude: clinic.geo.lng },
    hasMap: clinic.mapsUrl,
    availableLanguage: ["English", "Marathi", "Hindi"],
    openingHoursSpecification: days.filter((d) => clinic.hours[d]).map((d) => {
      const [opens, closes] = clinic.hours[d]!.split("–").map((s) => s.trim());
      return { "@type": "OpeningHoursSpecification", dayOfWeek: dayName[d], opens, closes };
    }),
    ...(clinic.sameAs.length ? { sameAs: clinic.sameAs } : {}),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
