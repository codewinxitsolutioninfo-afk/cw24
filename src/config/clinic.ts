/**
 * Single source of truth for clinic facts. Replace every TODO value.
 * Names, qualifications and registration numbers are NOT translated on purpose.
 */
export const clinic = {
  name: "Kendre's Eye & Dental Clinic",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.example.com", // TODO
  phone: "+910000000000", // TODO: with country code
  whatsapp: "910000000000", // TODO: digits only, country code first
  email: "", // TODO (optional)
  address: {
    street: "Above Tanishq Showroom, Near Signal camp,Gandhi Chauk",
    locality: "Gandhi chauk area",
    city: "Latur city",
    state: "Maharashtra",
    postalCode: "413512",
    country: "INDIA",
  },
  geo: { lat: 19.1383, lng: 77.321 }, // TODO exact coordinates (right-click pin in Google Maps)
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Kendre+Eye+and+Dental+Clinic", // TODO: paste your "Share" link
  hours: {
    mon: "10:00 – 20:00", tue: "10:00 – 20:00", wed: "10:00 – 20:00",
    thu: "10:00 – 20:00", fri: "10:00 – 20:00", sat: "10:00 – 20:00", sun: null,
  } as Record<"mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun", string | null>,
  // NMC / State Medical Council & Dental Council: show name, qualification, registration no.
  doctors: [
    { name: "Dr. Vishwanath Kendre", role: "eye" as const, qualifications: "MBBS, MS (Ophthalmology)", registrationNo: "TODO", council: "Maharashtra Medical Council" },
    { name: "Dr. Meenakshi Kendre", role: "dental" as const, qualifications: "BDS", registrationNo: "TODO", council: "Maharashtra State Dental Council" },
  ],
  sameAs: [] as string[], // Google Business Profile, Facebook, Instagram URLs
};
export const days = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"] as const;
