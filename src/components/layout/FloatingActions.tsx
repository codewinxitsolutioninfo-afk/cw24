"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MapPin, Phone, X, Eye, Smile } from "lucide-react";
import { clinics, site, telHref, waHref } from "@/lib/site";
import { useLang } from "@/lib/i18n";

function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="currentColor" aria-hidden>
      <path d="M16.04 3C8.86 3 3.03 8.82 3.03 16c0 2.3.6 4.53 1.74 6.5L3 29l6.68-1.75A12.94 12.94 0 0 0 16.04 29C23.2 29 29 23.18 29 16S23.2 3 16.04 3Zm0 23.63c-2.02 0-4-.54-5.72-1.57l-.41-.24-3.96 1.04 1.06-3.86-.27-.4A10.6 10.6 0 0 1 5.4 16c0-5.86 4.77-10.63 10.64-10.63 5.86 0 10.6 4.77 10.6 10.63 0 5.87-4.75 10.63-10.6 10.63Zm5.83-7.96c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.72.16-.21.32-.82 1.04-1 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66 0 1.57 1.14 3.09 1.3 3.3.16.21 2.25 3.43 5.45 4.81.76.33 1.35.52 1.82.67.76.24 1.46.21 2.01.13.61-.09 1.89-.77 2.15-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37Z" />
    </svg>
  );
}

type Panel = null | "wa" | "call";

export default function FloatingActions() {
  const { t } = useLang();
  const [panel, setPanel] = useState<Panel>(null);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setPanel(null);
    };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);

  const waText = t({
    en: "Hello, I would like to book an appointment at Kendre's Eye & Dental Clinic.",
    mr: "नमस्कार, मला केंद्रे नेत्र व दंत चिकित्सालयात अपॉइंटमेंट घ्यायची आहे.",
  });

  const options = [
    { id: "eye", icon: Eye, label: t(clinics.eye.name), number: clinics.eye.mobile, wa: clinics.eye.whatsapp },
    { id: "dental", icon: Smile, label: t(clinics.dental.name), number: clinics.dental.mobile, wa: clinics.dental.whatsapp },
  ];

  const btn =
    "relative grid h-12 w-12 sm:h-14 sm:w-14 place-items-center rounded-full shadow-[0_12px_30px_-8px_rgba(0,0,0,0.45)] transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-gold-300";

  return (
    <div ref={ref} className="fixed bottom-5 right-4 z-50 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {panel && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            className="w-72 overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-navy-900/10"
          >
            <div className={`flex items-center justify-between px-5 py-3 text-white ${panel === "wa" ? "bg-[#128C7E]" : "bg-navy-900"}`}>
              <span className="text-sm font-semibold">
                {panel === "wa" ? t({ en: "Chat on WhatsApp", mr: "व्हॉट्सअॅपवर बोला" }) : t({ en: "Call the clinic", mr: "दवाखान्याला फोन करा" })}
              </span>
              <button onClick={() => setPanel(null)} aria-label="Close">
                <X className="h-4 w-4" />
              </button>
            </div>
            <ul className="p-2">
              {options.map((o) => (
                <li key={o.id}>
                  <a
                    href={panel === "wa" ? waHref(o.wa, waText) : telHref(o.number)}
                    target={panel === "wa" ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-2xl p-3 transition hover:bg-gold-50"
                  >
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-navy-900 text-gold-300">
                      <o.icon className="h-5 w-5" />
                    </span>
                    <span className="text-sm">
                      <span className="block font-semibold text-navy-900">{o.label}</span>
                      <span className="text-navy-900/60">{o.number}</span>
                    </span>
                  </a>
                </li>
              ))}
              {panel === "call" && (
                <li>
                  <a href={telHref(clinics.eye.landline)} className="flex items-center gap-3 rounded-2xl p-3 transition hover:bg-gold-50">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-gold-100 text-gold-600">
                      <Phone className="h-5 w-5" />
                    </span>
                    <span className="text-sm">
                      <span className="block font-semibold text-navy-900">{t({ en: "Eye clinic landline", mr: "नेत्रालय लँडलाइन" })}</span>
                      <span className="text-navy-900/60">{clinics.eye.landline}</span>
                    </span>
                  </a>
                </li>
              )}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.a
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.9 }}
        href={site.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t({ en: "Open location in Google Maps", mr: "गूगल मॅपवर पत्ता उघडा" })}
        className={`${btn} group bg-gradient-to-br from-gold-300 to-gold-500 text-navy-950`}
      >
        <MapPin className="h-6 w-6" />
        <Tip>{t({ en: "Directions", mr: "दिशा" })}</Tip>
      </motion.a>

      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.8 }}
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setPanel((p) => (p === "call" ? null : "call"));
        }}
        aria-label={t({ en: "Call the clinic", mr: "फोन करा" })}
        className={`${btn} group bg-navy-900 text-gold-300 ring-2 ring-gold-400/50`}
      >
        <Phone className="h-6 w-6" />
        <Tip>{t({ en: "Call", mr: "फोन" })}</Tip>
      </motion.button>

      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.7 }}
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setPanel((p) => (p === "wa" ? null : "wa"));
        }}
        aria-label={t({ en: "Chat on WhatsApp", mr: "व्हॉट्सअॅप" })}
        className={`${btn} group bg-[#25D366] text-white`}
      >
        <span aria-hidden className="absolute inset-0 rounded-full bg-[#25D366] animate-pulse-ring" />
        <WhatsAppIcon className="relative h-7 w-7" />
        <Tip>WhatsApp</Tip>
      </motion.button>
    </div>
  );
}

function Tip({ children }: { children: React.ReactNode }) {
  return (
    <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-full bg-navy-950 px-3 py-1 text-xs font-medium text-white opacity-0 shadow transition group-hover:opacity-100">
      {children}
    </span>
  );
}
