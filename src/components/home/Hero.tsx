"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Eye, Smile, Phone, MapPin } from "lucide-react";
import AnimatedLogo from "@/components/ui/AnimatedLogo";
import { clinics, site, telHref } from "@/lib/site";
import { useLang } from "@/lib/i18n";

const eyeChips = [
  { title: { en: "Cataract Surgery", mr: "मोतीबिंदू शस्त्रक्रिया" } },
  { title: { en: "Retina Check-up", mr: "रेटिना तपासणी" } },
  { title: { en: "Squint Care", mr: "तिरळेपणा उपचार" } },
  { title: { en: "Contact Lenses", mr: "कॉन्टॅक्ट लेन्स" } },
  { title: { en: "Computerised Eye Test", mr: "कॉम्प्युटर नेत्र तपासणी" } },
];
// Ring order alternates long and short names so neighbours stay clear of each other on phones.
const dentalChips = [
  { title: { en: "Root Canal", mr: "रूट कॅनल" } },
  { title: { en: "Kids' Dentistry", mr: "लहान मुलांचे दंतोपचार" } },
  { title: { en: "Aligners", mr: "अलाइनर्स" } },
  { title: { en: "Zirconia & E-Max", mr: "झिरकोनिया व E-Max" } },
  { title: { en: "Braces", mr: "ब्रेसेस" } },
  { title: { en: "Smile Designing", mr: "स्माईल डिझायनिंग" } },
  { title: { en: "Implants", mr: "इम्प्लांट" } },
  { title: { en: "Teeth Cleaning", mr: "दात स्वच्छता" } },
  { title: { en: "Dentures", mr: "कवळी" } },
];

const rotating = [
  { en: "your eyes", mr: "तुमच्या डोळ्यांची" },
  { en: "your smile", mr: "तुमच्या हास्याची" },
  { en: "your family", mr: "तुमच्या कुटुंबाची" },
];

// Server and browser can differ in the last digits of sin/cos, which breaks hydration.
const round = (n: number) => Math.round(n * 100) / 100;

function Orbit({ items, radius, duration, reverse, kind }: { items: { title: { en: string; mr: string } }[]; radius: number; duration: number; reverse?: boolean; kind: "eye" | "dental" }) {
  const { t } = useLang();
  return (
    // Remount the whole ring when the number of labels changes, so every label's
    // counter-spin starts together with the ring and the text stays level.
    <div
      key={items.length}
      className="absolute inset-0"
      style={{ animation: `${reverse ? "spin-rev" : "spin"} ${duration}s linear infinite` }}
    >
      <div
        className={`absolute rounded-full border ${kind === "eye" ? "border-iris/30" : "border-gold-400/35 border-dashed"}`}
        style={{ inset: `${50 - radius}%` }}
      />
      {items.map((s, i) => {
        const a = (i / items.length) * Math.PI * 2;
        return (
          <div
            key={i}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${round(50 + radius * Math.cos(a))}%`, top: `${round(50 + radius * Math.sin(a))}%` }}
          >
            <div style={{ animation: `${reverse ? "spin" : "spin-rev"} ${duration}s linear infinite` }}>
              <span
                className={`inline-flex items-center gap-1 sm:gap-1.5 whitespace-nowrap rounded-full px-1.5 py-1 text-[9px] sm:px-3 sm:py-1.5 sm:text-[11px] font-medium shadow-lg backdrop-blur ${
                  kind === "eye" ? "bg-navy-800/80 text-white ring-1 ring-iris/40" : "bg-white/90 text-navy-900 ring-1 ring-gold-400/50"
                }`}
                style={{ display: "inline-flex" }}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${kind === "eye" ? "bg-iris" : "bg-gold-500"}`} />
                {t(s.title)}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function Hero() {
  const { t, lang } = useLang();
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setIdx((i) => (i + 1) % rotating.length), 2600);
    return () => window.clearInterval(id);
  }, []);

  // gentle parallax tilt of the orbit with the cursor
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-1, 1], [8, -8]), { stiffness: 80, damping: 15 });
  const ry = useSpring(useTransform(mx, [-1, 1], [-8, 8]), { stiffness: 80, damping: 15 });

  return (
    <section
      className="relative isolate min-h-[100svh] overflow-hidden bg-navy-950 pt-28 text-white sm:pt-36"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(((e.clientX - r.left) / r.width) * 2 - 1);
        my.set(((e.clientY - r.top) / r.height) * 2 - 1);
      }}
    >
      {/* backdrop */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-grid" />
      <div aria-hidden className="absolute -left-40 top-20 -z-10 h-[34rem] w-[34rem] rounded-full bg-iris/25 blur-[120px]" />
      <div aria-hidden className="absolute -right-20 bottom-0 -z-10 h-[30rem] w-[30rem] rounded-full bg-gold-500/25 blur-[120px]" />
      <svg aria-hidden className="absolute bottom-0 left-0 -z-10 w-full text-cream" viewBox="0 0 1440 120" preserveAspectRatio="none">
        <path fill="currentColor" d="M0 120V70c240 40 480 50 720 20s480-70 720-30v60z" />
      </svg>

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 pb-36 lg:grid-cols-2 lg:gap-6">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex flex-wrap items-center gap-2 rounded-full bg-white/5 py-1.5 pl-1.5 pr-4 text-xs ring-1 ring-white/15"
          >
            <span className="rounded-full bg-gradient-to-r from-gold-300 to-gold-500 px-2.5 py-0.5 font-semibold text-navy-950">
              {t({ en: "Gandhi Chauk, Latur", mr: "गांधी चौक, लातूर" })}
            </span>
            <span className="text-white/75">{t({ en: "Tejal Netralaya · Multispeciality Dental", mr: "तेजल नेत्रालय · मल्टिस्पेशालिटी डेंटल" })}</span>
          </motion.div>

          <h1 className="mt-7 font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            <motion.span initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.8 }} className="block">
              {t({ en: "Clear Vision.", mr: "स्पष्ट दृष्टी." })}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.8 }}
              className="block text-gold-gradient"
            >
              {t({ en: "Confident Smile.", mr: "आत्मविश्वासपूर्ण हास्य." })}
            </motion.span>
          </h1>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }} className="mt-6 flex flex-wrap items-baseline gap-x-2 text-xl text-white/80 sm:text-2xl">
            <span className={lang === "mr" ? "order-2" : ""}>{t({ en: "Thoughtful care for", mr: "काळजी" })}</span>
            <span className={`relative inline-block h-[1.5em] overflow-hidden align-bottom ${lang === "mr" ? "order-1" : ""}`}>
              <span className="invisible font-semibold">{t(rotating.reduce((a, b) => (t(b).length > t(a).length ? b : a)))}</span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={idx}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: "-100%", opacity: 0 }}
                  transition={{ duration: 0.45 }}
                  className="absolute left-0 font-semibold text-gold-300"
                >
                  {t(rotating[idx])}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.p>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }} className="mt-5 max-w-xl text-white/65">
            {t({
              en: "Eye care by Dr. Vishwanath Kendre and dental care by Dr. Meenakshi Kendre – two specialities, one trusted address for the whole family.",
              mr: "डॉ. विश्वनाथ केंद्रे यांचे नेत्र उपचार आणि डॉ. मीनाक्षी केंद्रे यांचे दंत उपचार – दोन विशेष सेवा, संपूर्ण कुटुंबासाठी एकच पत्ता.",
            })}
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65 }} className="mt-9 grid gap-3 sm:grid-cols-2">
            <Link
              href="/eye-care"
              className="group relative flex items-center gap-4 overflow-hidden rounded-2xl bg-gradient-to-br from-iris to-navy-700 p-4 shadow-xl ring-1 ring-white/10"
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/15">
                <Eye className="h-6 w-6" />
              </span>
              <span className="flex-1">
                <span className="block text-xs text-white/70">{t({ en: "Tejal Netralaya", mr: "तेजल नेत्रालय" })}</span>
                <span className="font-semibold">{t({ en: "Explore Eye Care", mr: "नेत्र उपचार पहा" })}</span>
              </span>
              <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
              <span className="absolute inset-y-0 -left-1/2 w-1/3 animate-shimmer bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            </Link>
            <Link
              href="/dental-care"
              className="group relative flex items-center gap-4 overflow-hidden rounded-2xl bg-gradient-to-br from-gold-300 to-gold-500 p-4 text-navy-950 shadow-xl"
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/40">
                <Smile className="h-6 w-6" />
              </span>
              <span className="flex-1">
                <span className="block text-xs text-navy-950/70">{t({ en: "Multispeciality Dental", mr: "मल्टिस्पेशालिटी डेंटल" })}</span>
                <span className="font-semibold">{t({ en: "Explore Dental Care", mr: "दंत उपचार पहा" })}</span>
              </span>
              <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
            </Link>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/65">
            <a href={telHref(clinics.eye.landline)} className="inline-flex items-center gap-2 hover:text-gold-300">
              <Phone className="h-4 w-4 text-gold-400" /> {clinics.eye.landline}
            </a>
            <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-gold-300">
              <MapPin className="h-4 w-4 text-gold-400" /> {t({ en: "Get directions", mr: "दिशा मिळवा" })}
            </a>
          </motion.div>
        </div>

        {/* Orbit visual */}
        <motion.div
          style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 1 }}
          className="relative mx-auto aspect-square w-[82%] max-w-[560px] sm:w-full"
        >
          <Orbit items={dentalChips} radius={46} duration={70} kind="dental" />
          <Orbit items={eyeChips} radius={31} duration={55} reverse kind="eye" />
          <div className="absolute left-1/2 top-1/2 grid h-[38%] w-[38%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white shadow-[0_0_80px_10px_rgba(235,199,92,0.35),inset_0_-10px_30px_rgba(10,26,63,0.12)]">
            <AnimatedLogo size={150} glow rings priority className="scale-[0.72] sm:scale-100" />
          </div>
          {/* floating badges */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute -left-10 -top-2 hidden rounded-2xl glass px-4 py-3 text-xs xl:block"
          >
            <p className="text-gold-300">{t({ en: "Modern AC", mr: "आधुनिक वातानुकूलित" })}</p>
            <p className="font-semibold">{t({ en: "Operation Theatre", mr: "ऑपरेशन थिएटर" })}</p>
          </motion.div>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 6, repeat: Infinity }}
            className="absolute -bottom-2 -right-6 hidden rounded-2xl glass px-4 py-3 text-xs xl:block"
          >
            <p className="text-gold-300">{t({ en: "On premises", mr: "एकाच ठिकाणी" })}</p>
            <p className="font-semibold">{t({ en: "Optical & Medical Shop", mr: "ऑप्टिकल व मेडिकल शॉप" })}</p>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        aria-hidden
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-20 left-1/2 hidden h-10 w-6 -translate-x-1/2 rounded-full border-2 border-white/30 sm:block"
      >
        <span className="absolute left-1/2 top-2 h-2 w-1 -translate-x-1/2 rounded-full bg-gold-300" />
      </motion.div>
    </section>
  );
}
