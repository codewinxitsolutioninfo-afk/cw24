/**
 * Central clinic configuration.
 * Update these values in one place and they flow through the whole site
 * (navbar, footer, floating buttons, contact page, SEO and JSON-LD).
 */

export type L = { en: string; mr: string };

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.kendreclinic.in").replace(/\/$/, "");

export const site = {
  name: "Kendre's Eye & Dental Clinic",
  nameMr: "केंद्रे यांचे डोळ्यांचा व दातांचा दवाखाना",
  shortName: "Kendre's Clinic",
  tagline: { en: "Clear Vision, Confident Smile", mr: "स्पष्ट दृष्टी, आत्मविश्वासपूर्ण हास्य" } as L,
  description:
    "Kendre's Eye & Dental Clinic, Ganj Golai, Latur. Tejal Netralaya eye clinic by Dr. Vishwanath Kendre (eye specialist) and a multispeciality dental clinic by Dr. Meenakshi Kendre, under one roof.",
  address: {
    street: "Ganj Golai",
    locality: "Latur",
    region: "Maharashtra",
    postalCode: "413512",
    country: "IN",
    full: { en: "Ganj Golai, Latur, Maharashtra 413512", mr: "गंज गोलाई, लातूर, महाराष्ट्र ४१३५१२" } as L,
  },
  mapsQuery: "Kendre Eye and Dental Clinic, Ganj Golai, Latur, Maharashtra",
  get mapsUrl() {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(this.mapsQuery)}`;
  },
  get mapsEmbed() {
    return `https://maps.google.com/maps?q=${encodeURIComponent(this.mapsQuery)}&z=16&output=embed`;
  },
  // Timings were not available from public sources. Leave empty to show "Call to confirm timings".
  hours: [] as { days: L; time: string }[],
  agency: { name: "CodeWinx IT Solutions", url: "https://codewinxitsolution.com" },
};

export type Department = "eye" | "dental";

export const clinics = {
  eye: {
    id: "eye" as const,
    name: { en: "Tejal Netralaya – Eye Clinic", mr: "तेजल नेत्रालय – डोळ्यांचा दवाखाना" } as L,
    doctor: { en: "Dr. Vishwanath Kendre", mr: "डॉ. विश्वनाथ केंद्रे" } as L,
    role: { en: "Eye Specialist", mr: "नेत्र तज्ञ" } as L,
    landline: "02382-242477",
    mobile: "9422658657",
    whatsapp: "919422658657",
    // NMC: add the doctor's verified qualifications and State Medical Council registration number here.
    qualifications: "",
    registration: "",
  },
  dental: {
    id: "dental" as const,
    name: { en: "Multispeciality Dental Clinic", mr: "मल्टिस्पेशालिटी डेंटल क्लिनिक" } as L,
    doctor: { en: "Dr. Meenakshi Kendre", mr: "डॉ. मीनाक्षी केंद्रे" } as L,
    role: { en: "Dental Surgeon", mr: "दंत चिकित्सक" } as L,
    landline: "",
    mobile: "9404597239",
    whatsapp: "919404597239",
    qualifications: "",
    registration: "",
  },
};

export const navLinks: { href: string; label: L }[] = [
  { href: "/", label: { en: "Home", mr: "मुख्यपृष्ठ" } },
  { href: "/eye-care", label: { en: "Eye Care", mr: "नेत्र उपचार" } },
  { href: "/dental-care", label: { en: "Dental Care", mr: "दंत उपचार" } },
  { href: "/doctors", label: { en: "Doctors", mr: "डॉक्टर" } },
  { href: "/facilities", label: { en: "Facilities", mr: "सुविधा" } },
  { href: "/patient-guide", label: { en: "Patient Guide", mr: "रुग्ण मार्गदर्शक" } },
  { href: "/contact", label: { en: "Contact", mr: "संपर्क" } },
];

export const telHref = (n: string) => `tel:${n.replace(/[^0-9+]/g, "").replace(/^0?(\d{10})$/, "+91$1")}`;
export const waHref = (n: string, text?: string) =>
  `https://wa.me/${n}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
