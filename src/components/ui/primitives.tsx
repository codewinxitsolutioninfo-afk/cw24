"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Phone, MessageCircle, ChevronRight } from "lucide-react";
import type { L } from "@/lib/site";
import { clinics, telHref, waHref } from "@/lib/site";
import { useLang } from "@/lib/i18n";

export function Reveal({ children, delay = 0, className = "", y = 28 }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  dark = false,
}: {
  eyebrow: L;
  title: L;
  subtitle?: L;
  align?: "center" | "left";
  dark?: boolean;
}) {
  const { t } = useLang();
  return (
    <Reveal className={`mb-12 ${align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-2xl"}`}>
      <span
        className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] ${
          dark ? "bg-white/10 text-gold-300 ring-1 ring-white/15" : "bg-gold-100 text-gold-600"
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-current" />
        {t(eyebrow)}
      </span>
      <h2 className={`mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl ${dark ? "text-white" : "text-navy-900"}`}>
        {t(title)}
      </h2>
      {subtitle && <p className={`mt-4 text-base sm:text-lg ${dark ? "text-white/70" : "text-navy-900/65"}`}>{t(subtitle)}</p>}
    </Reveal>
  );
}

export function PageHero({ eyebrow, title, subtitle, crumb, backdrop, children }: { eyebrow: L; title: L; subtitle: L; crumb: L; backdrop?: ReactNode; children?: ReactNode }) {
  const { t } = useLang();
  return (
    <section className="relative overflow-hidden bg-navy-950 pb-20 pt-36 text-white sm:pt-44">
      <div aria-hidden className="absolute inset-0 bg-grid" />
      <div aria-hidden className="absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-iris/25 blur-3xl" />
      <div aria-hidden className="absolute -bottom-40 -left-20 h-[26rem] w-[26rem] rounded-full bg-gold-500/20 blur-3xl" />
      {backdrop}
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-xs text-white/60">
            <Link href="/" className="hover:text-gold-300">
              {t({ en: "Home", mr: "मुख्यपृष्ठ" })}
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-gold-300">{t(crumb)}</span>
          </nav>
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-300 ring-1 ring-white/15"
          >
            {t(eyebrow)}
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7 }}
            className="mt-5 font-display text-4xl font-bold leading-[1.1] sm:text-5xl lg:text-6xl"
          >
            {t(title)}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="mt-6 max-w-2xl text-lg text-white/70"
          >
            {t(subtitle)}
          </motion.p>
        </div>
        {children && <div className="lg:col-span-5">{children}</div>}
      </div>
    </section>
  );
}

export function Faq({ items }: { items: { q: L; a: L }[] }) {
  const { t } = useLang();
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-navy-900/10 overflow-hidden rounded-3xl bg-white shadow-[0_20px_60px_-30px_rgba(10,26,63,0.35)] ring-1 ring-navy-900/5">
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={i}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left sm:px-8"
            >
              <span className="font-semibold text-navy-900">{t(f.q)}</span>
              <span
                className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition ${
                  isOpen ? "rotate-180 bg-gold-400 text-navy-950" : "bg-navy-900/5 text-navy-900"
                }`}
              >
                <ChevronDown className="h-4 w-4" />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <p className="px-6 pb-6 text-navy-900/70 sm:px-8">{t(f.a)}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

export function CtaBand({ dept }: { dept?: "eye" | "dental" }) {
  const { t } = useLang();
  const list = dept ? [clinics[dept]] : [clinics.eye, clinics.dental];
  return (
    <section className="px-4 py-20 sm:px-6">
      <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-navy-900 via-navy-800 to-navy-950 p-10 text-white shadow-2xl sm:p-14">
        <div aria-hidden className="absolute inset-0 bg-grid opacity-70" />
        <div aria-hidden className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold-400/30 blur-3xl" />
        <div className="relative grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              {t({ en: "Plan your visit with a quick call", mr: "एका फोनवर तुमची भेट ठरवा" })}
            </h2>
            <p className="mt-4 text-white/70">
              {t({
                en: "Speak directly with the clinic to confirm timings and book a consultation.",
                mr: "वेळ निश्चित करण्यासाठी व सल्लामसलतीसाठी थेट दवाखान्याशी बोला.",
              })}
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {list.map((c) => (
              <div key={c.id} className="rounded-3xl glass p-5">
                <p className="text-xs uppercase tracking-[0.18em] text-gold-300">{t(c.name)}</p>
                <p className="mt-1 font-semibold">{t(c.doctor)}</p>
                <div className="mt-4 flex gap-2">
                  <a
                    href={telHref(c.mobile)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-gold-400 px-3 py-2 text-sm font-semibold text-navy-950 hover:bg-gold-300"
                  >
                    <Phone className="h-4 w-4" /> {t({ en: "Call", mr: "फोन" })}
                  </a>
                  <a
                    href={waHref(c.whatsapp)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-white/10 px-3 py-2 text-sm font-semibold ring-1 ring-white/20 hover:bg-white/20"
                  >
                    <MessageCircle className="h-4 w-4" /> WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
