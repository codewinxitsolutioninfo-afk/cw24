"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { MapPin, Phone, Clock, ArrowUpRight } from "lucide-react";
import { clinics, navLinks, site, telHref } from "@/lib/site";
import { eyeServices } from "@/content/eye";
import { useLang } from "@/lib/i18n";

// Footer-only contact details. The rest of the site reads these from "@/lib/site".
const footerAddress = {
  en: "Near Kamdar Petrol Pump, Signal Camp Main Road, Gandhi Chauk, Latur",
  mr: "कामदार पेट्रोल पंपाजवळ, सिग्नल कॅम्प मेन रोड, गांधी चौक, लातूर",
};
const footerEyeMobile = "9404597240";
// Footer-only dental list. Each entry links to its section on the dental page, or to the page itself.
const footerDentalServices = [
  { href: "/dental-care#root-canal", label: { en: "Root Canal with Rotary Instruments", mr: "रोटरी इन्स्ट्रुमेंट्सद्वारे रूट कॅनल" } },
  { href: "/dental-care#dentures", label: { en: "Dentures", mr: "कवळी" } },
  { href: "/dental-care#crowns", label: { en: "Removable & Fixed Teeth and Crowns", mr: "काढघालीचे व फिक्स दात आणि कॅप" } },
  { href: "/dental-care#implants", label: { en: "Implants", mr: "इम्प्लांट" } },
  { href: "/dental-care#fillings", label: { en: "Tooth-Coloured Composite Fillings", mr: "दाताच्या रंगाचे कंपोझिट फिलिंग" } },
  { href: "/dental-care#gap-closure", label: { en: "Front Teeth Gap Closure (Diastema)", mr: "समोरील दातांमधील फटी भरणे (डायस्टेमा)" } },
  { href: "/dental-care", label: { en: "Smile Designing", mr: "स्माईल डिझायनिंग" } },
  { href: "/dental-care#cleaning", label: { en: "Teeth Cleaning", mr: "दात स्वच्छ करणे" } },
  { href: "/dental-care#bleaching", label: { en: "Teeth Bleaching (Whitening)", mr: "दात पांढरे करणे (ब्लीचिंग)" } },
  { href: "/dental-care#braces", label: { en: "Fixed Orthodontic Treatment (Aligners & Braces)", mr: "फिक्स ऑर्थोडोंटिक उपचार (अलाइनर्स व ब्रेसेस)" } },
  { href: "/dental-care", label: { en: "Tooth Extraction", mr: "दात काढणे" } },
  { href: "/dental-care#impacted-tooth", label: { en: "Surgical Removal of Wisdom Tooth", mr: "शस्त्रक्रियेद्वारे अक्कलदाढ काढणे" } },
];

export default function Footer() {
  const { t } = useLang();
  const [year, setYear] = useState(2026);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- keep the copyright year current on the client
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white/75">
      <div aria-hidden className="absolute inset-0 bg-grid opacity-60" />
      <div aria-hidden className="absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-gold-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 pb-10 pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="inline-block rounded-3xl bg-white p-4 shadow-xl">
              <Image src="/images/logo-full.png" alt="Kendre's Eye & Dental Clinic" width={220} height={162} className="h-auto w-48" />
            </div>
            <p className="mt-6 max-w-sm text-sm leading-relaxed">
              {t({
                en: "Tejal Netralaya eye clinic and a multispeciality dental clinic, side by side at Ganj Golai, Latur.",
                mr: "तेजल नेत्रालय व मल्टिस्पेशालिटी डेंटल क्लिनिक, गंज गोलाई, लातूर येथे एकाच ठिकाणी.",
              })}
            </p>
            <div className="mt-6 space-y-3 text-sm">
              <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-gold-300">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                {t(footerAddress)}
              </a>
              <p className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                {t({ en: "Please call to confirm consultation timings", mr: "वेळेसाठी कृपया फोन करून खात्री करा" })}
              </p>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">{t({ en: "Explore", mr: "पृष्ठे" })}</h3>
            <ul className="space-y-2.5 text-sm">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-gold-300">
                    {t(l.label)}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/disclaimer" className="hover:text-gold-300">
                  {t({ en: "Medical Disclaimer", mr: "वैद्यकीय अस्वीकरण" })}
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-gold-300">
                  {t({ en: "Privacy Policy", mr: "गोपनीयता धोरण" })}
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">{t(clinics.eye.name)}</h3>
            <ul className="space-y-2 text-sm">
              {eyeServices.slice(0, 6).map((s) => (
                <li key={s.id}>
                  <Link href={`/eye-care#${s.id}`} className="hover:text-gold-300">
                    {t(s.title)}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-5 space-y-1.5 text-sm">
              <a href={telHref(clinics.eye.landline)} className="flex items-center gap-2 hover:text-gold-300">
                <Phone className="h-3.5 w-3.5 text-gold-400" /> {clinics.eye.landline}
              </a>
              <a href={telHref(footerEyeMobile)} className="flex items-center gap-2 hover:text-gold-300">
                <Phone className="h-3.5 w-3.5 text-gold-400" /> {footerEyeMobile}
              </a>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">{t(clinics.dental.name)}</h3>
            <ul className="space-y-2 text-sm">
              {footerDentalServices.map((s) => (
                <li key={s.label.en}>
                  <Link href={s.href} className="hover:text-gold-300">
                    {t(s.label)}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-5 text-sm">
              <a href={telHref(clinics.dental.mobile)} className="flex items-center gap-2 hover:text-gold-300">
                <Phone className="h-3.5 w-3.5 text-gold-400" /> {clinics.dental.mobile}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 rounded-2xl border border-white/10 bg-white/5 p-5 text-xs leading-relaxed text-white/60">
          <strong className="text-gold-300">{t({ en: "Disclaimer: ", mr: "अस्वीकरण: " })}</strong>
          {t({
            en: "Information on this website is for general awareness only and is not a substitute for a consultation with a qualified doctor. Diagnosis and treatment are decided only after a clinical examination. Individual results vary. This website does not offer any guarantee of outcome.",
            mr: "या वेबसाइटवरील माहिती केवळ सर्वसाधारण जनजागृतीसाठी आहे; ती पात्र डॉक्टरांच्या सल्ल्याला पर्याय नाही. निदान व उपचार प्रत्यक्ष तपासणीनंतरच ठरवले जातात. परिणाम व्यक्तीनुसार वेगवेगळे असतात. ही वेबसाइट कोणत्याही परिणामाची हमी देत नाही.",
          })}{" "}
          <Link href="/disclaimer" className="text-gold-300 underline-offset-2 hover:underline">
            {t({ en: "Read full disclaimer", mr: "संपूर्ण अस्वीकरण वाचा" })}
          </Link>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs sm:flex-row">
          <p>
            © {year} {site.name}. {t({ en: "All rights reserved.", mr: "सर्व हक्क राखीव." })}
          </p>
          <p className="flex items-center gap-1">
            {t({ en: "Designed & developed by", mr: "डिझाइन व विकास:" })}{" "}
            <a
              href={site.agency.url}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-0.5 font-semibold text-gold-300 hover:text-gold-200"
            >
              {site.agency.name}
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
