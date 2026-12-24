"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Pause, Phone, Play, ShieldAlert } from "lucide-react";
import { crownMaterials, dentalCategories, dentalFaqs, dentalServices, oralCancerSigns, rctSteps } from "@/content/dental";
import { clinics, telHref } from "@/lib/site";
import { useLang } from "@/lib/i18n";
import { Faq, Reveal, SectionHeading } from "@/components/ui/primitives";
import { FloatingIcons } from "@/components/ui/FloatingIcons";
import ServiceExplorer from "@/components/ui/ServiceExplorer";

export function DentalHeroVisual() {
  const { t } = useLang();
  return (
    <div className="relative rounded-[2rem] glass p-8 text-center">
      <div className="relative mx-auto h-60 w-60 overflow-hidden rounded-3xl bg-white">
        {/* scaled up to trim the white margin around the artwork */}
        <Image
          src="/images/teeth%20implant.jpeg"
          alt=""
          fill
          sizes="320px"
          loading="eager"
          className="scale-[1.3] object-cover"
        />
      </div>
      <p className="mt-4 font-display text-xl font-bold">{t(clinics.dental.doctor)}</p>
      <p className="text-sm text-white/60">{t(clinics.dental.role)}</p>
      <a
        href={telHref(clinics.dental.mobile)}
        className="mt-5 inline-flex items-center gap-2 rounded-full bg-gold-400 px-5 py-2.5 text-sm font-semibold text-navy-950"
      >
        <Phone className="h-4 w-4" /> {clinics.dental.mobile}
      </a>
    </div>
  );
}

export function DentalServicesSection() {
  return (
    <section className="relative px-4 py-24 sm:px-6">
      <FloatingIcons kind="tooth" />
      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          eyebrow={{ en: "Available facilities", mr: "उपलब्ध सुविधा" }}
          title={{ en: "Complete dental care, organised by need", mr: "गरजेनुसार संपूर्ण दंत उपचार" }}
          subtitle={{ en: "Filter by what you need, then select a treatment.", mr: "तुमची गरज निवडा आणि उपचार पहा." }}
        />
        <ServiceExplorer services={dentalServices} filters={dentalCategories} theme="dental" />
      </div>
    </section>
  );
}

function CrownSvg({ tone, shine, metal }: { tone: string; shine: number; metal: boolean }) {
  return (
    <svg viewBox="0 0 200 240" className="h-64 w-auto drop-shadow-2xl" aria-hidden>
      <defs>
        <linearGradient id="crown-body" x1="0" y1="0" x2="1" y2="1">
          <motion.stop offset="0%" animate={{ stopColor: "#ffffff" }} />
          <motion.stop offset="100%" animate={{ stopColor: tone }} />
        </linearGradient>
        <linearGradient id="crown-shine" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#fff" stopOpacity="0" />
          <stop offset="50%" stopColor="#fff" stopOpacity="1" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* root / gum */}
      <path d="M40 150 Q100 175 160 150 L160 240 L40 240Z" fill="#f4a3a8" opacity="0.6" />
      <path d="M70 150 L80 230 Q100 236 120 230 L130 150Z" fill="#e9d8b8" />
      {/* crown */}
      <motion.path
        d="M30 70 C30 30 60 20 80 30 C92 36 108 36 120 30 C140 20 170 30 170 70 C170 110 160 140 150 152 Q100 170 50 152 C40 140 30 110 30 70Z"
        fill={metal ? "#a8a29e" : "url(#crown-body)"}
        stroke={metal ? "#78716c" : "#d6cfc1"}
        strokeWidth="4"
        initial={false}
        animate={{ scale: [0.96, 1] }}
        key={tone}
        style={{ transformOrigin: "100px 90px" }}
      />
      {/* gum-line metal margin for PFM */}
      <motion.path d="M50 152 Q100 170 150 152" fill="none" stroke="#57534e" strokeWidth="4" animate={{ opacity: tone === "#F5F0E6" ? 0.8 : 0 }} />
      <motion.ellipse cx="72" cy="70" rx="14" ry="30" fill="url(#crown-shine)" animate={{ opacity: shine }} transform="rotate(-15 72 70)" />
    </svg>
  );
}

export function CrownComparator() {
  const { t } = useLang();
  const [id, setId] = useState(crownMaterials[2].id);
  const m = crownMaterials.find((x) => x.id === id)!;
  return (
    <section className="relative overflow-hidden bg-navy-950 px-4 py-24 text-white sm:px-6">
      <div aria-hidden className="absolute inset-0 bg-grid" />
      <div aria-hidden className="absolute -left-20 bottom-0 h-96 w-96 rounded-full bg-gold-500/20 blur-3xl" />
      <FloatingIcons kind="tooth" dark />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          dark
          eyebrow={{ en: "Crown studio", mr: "कॅप स्टुडिओ" }}
          title={{ en: "Compare crown materials side by side", mr: "कॅपचे प्रकार एकमेकांशी तुलना करा" }}
          subtitle={{
            en: "Metal, ceramic, zirconia and E-Max – tap each to see how they differ. Your dentist will recommend what suits your tooth.",
            mr: "मेटल, सिरॅमिक, झिरकोनिया व E-Max – प्रत्येकावर क्लिक करून फरक पहा. तुमच्या दातासाठी योग्य पर्याय डॉक्टर सुचवतील.",
          }}
        />
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="relative grid place-items-center rounded-[2.5rem] bg-gradient-to-b from-navy-800 to-navy-900 p-10 ring-1 ring-white/10">
            <div aria-hidden className="absolute inset-x-10 bottom-10 h-6 rounded-full bg-black/40 blur-xl" />
            <CrownSvg tone={m.tone} shine={m.shine} metal={m.id === "metal"} />
            <AnimatePresence mode="wait">
              <motion.p
                key={m.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="mt-4 font-display text-3xl font-bold text-gold-300"
              >
                {t(m.name)}
              </motion.p>
            </AnimatePresence>
          </div>
          <div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {crownMaterials.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setId(c.id)}
                  className={`relative rounded-2xl px-3 py-4 text-sm font-semibold transition ${
                    id === c.id ? "text-navy-950" : "bg-white/5 text-white/80 ring-1 ring-white/15 hover:bg-white/10"
                  }`}
                >
                  {id === c.id && <motion.span layoutId="crown-pick" className="absolute inset-0 rounded-2xl bg-gradient-to-br from-gold-200 to-gold-500" />}
                  <span className="relative flex flex-col items-center gap-2">
                    <span className="h-6 w-6 rounded-full ring-2 ring-white/40" style={{ background: c.tone }} />
                    {t(c.name)}
                  </span>
                </button>
              ))}
            </div>
            <AnimatePresence mode="wait">
              <motion.dl
                key={m.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                className="mt-8 space-y-4"
              >
                {[
                  { k: { en: "Appearance", mr: "दिसणे" }, v: m.look },
                  { k: { en: "Often chosen for", mr: "सहसा कशासाठी" }, v: m.best },
                  { k: { en: "Good to know", mr: "लक्षात ठेवा" }, v: m.note },
                ].map((row, i) => (
                  <div key={i} className="rounded-2xl glass p-5">
                    <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">{t(row.k)}</dt>
                    <dd className="mt-1 text-white/85">{t(row.v)}</dd>
                  </div>
                ))}
              </motion.dl>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Pulp chamber with a canal down the centre of each root (x = 76 and x = 124). */
const CANAL_PATH =
  "M66 72 Q100 60 134 72 L131 108 Q130 118 129 132 L126 228 L122 228 L119 132 Q118 122 108 122 L92 122 Q82 122 81 132 L78 228 L74 228 L71 132 Q70 118 69 108Z";

export function RctStepper() {
  const { t } = useLang();
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => setStep((s) => (s + 1) % rctSteps.length), 2200);
    return () => window.clearInterval(id);
  }, [playing]);

  const fill = (step + 1) / rctSteps.length;
  const filing = step === 2 || step === 3;

  return (
    <section className="relative px-4 py-24 sm:px-6">
      <FloatingIcons kind="tooth" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow={{ en: "Rotary root canal", mr: "रोटरी रूट कॅनल" }}
          title={{ en: "How a root canal works, step by step", mr: "रूट कॅनल कसे होते, टप्प्याटप्प्याने" }}
        />
        <div className="grid items-center gap-10 rounded-[2.5rem] bg-white p-8 shadow-[0_30px_80px_-40px_rgba(10,26,63,0.45)] ring-1 ring-navy-900/5 sm:p-12 lg:grid-cols-5">
          <div className="grid place-items-center lg:col-span-2">
            <svg viewBox="0 0 200 260" className="h-72 w-auto" aria-hidden>
              <path
                d="M40 60 C40 20 80 18 100 30 C120 18 160 20 160 60 C160 100 150 120 146 140 L132 240 Q124 250 116 240 L104 150 L96 150 L84 240 Q76 250 68 240 L54 140 C50 120 40 100 40 60Z"
                fill="#fffdf8"
                stroke="#0a1a3f"
                strokeWidth="5"
              />
              {/* pulp chamber + one canal down the middle of each root */}
              <path d={CANAL_PATH} fill="#fde2e4" />
              <motion.path
                d={CANAL_PATH}
                fill="#c9971c"
                style={{ originY: 0 }}
                animate={{ scaleY: step >= 4 ? 1 : 0, opacity: step >= 4 ? 1 : 0 }}
                transition={{ duration: 0.8 }}
              />
              {/* rotary file, sliding straight down the centre of the left canal (x = 76) */}
              <motion.g
                initial={false}
                animate={{ y: filing ? 0 : -110, opacity: filing ? 1 : 0 }}
                transition={{ duration: 0.8 }}
              >
                <path d="M73.5 20 L78.5 20 L77 222 L75 222Z" fill="#78716c" />
                <rect x="68" y="2" width="16" height="22" rx="4" fill="#0a1a3f" />
              </motion.g>
              {/* crown cap */}
              <motion.path
                d="M38 62 C38 18 80 14 100 28 C120 14 162 18 162 62 C162 80 158 92 154 100 L46 100 C42 92 38 80 38 62Z"
                fill="#e0b23a"
                opacity="0.9"
                animate={{ y: step === 5 ? 0 : -80, opacity: step === 5 ? 0.9 : 0 }}
                transition={{ type: "spring", stiffness: 120, damping: 14 }}
              />
              {/* numbness shimmer */}
              {step === 0 && (
                <motion.circle cx="100" cy="150" r="80" fill="#1d6fe0" initial={{ opacity: 0 }} animate={{ opacity: [0.05, 0.18, 0.05] }} transition={{ duration: 1.4, repeat: Infinity }} />
              )}
            </svg>
          </div>
          <div className="lg:col-span-3">
            <div className="mb-6 h-1.5 overflow-hidden rounded-full bg-navy-900/10">
              <motion.div className="h-full bg-gradient-to-r from-gold-300 to-gold-500" animate={{ width: `${fill * 100}%` }} />
            </div>
            <ol className="space-y-2">
              {rctSteps.map((s, i) => (
                <li key={i}>
                  <button
                    onClick={() => {
                      setStep(i);
                      setPlaying(false);
                    }}
                    className={`flex w-full items-center gap-4 rounded-2xl px-4 py-3 text-left transition ${
                      i === step ? "bg-navy-900 text-white" : i < step ? "text-navy-900" : "text-navy-900/45 hover:bg-cream"
                    }`}
                  >
                    <span
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-bold ${
                        i === step ? "bg-gold-400 text-navy-950" : i < step ? "bg-gold-100 text-gold-600" : "bg-navy-900/5"
                      }`}
                    >
                      {i < step ? <Check className="h-4 w-4" /> : i + 1}
                    </span>
                    <span className="font-medium">{t(s)}</span>
                  </button>
                </li>
              ))}
            </ol>
            <button
              onClick={() => setPlaying((p) => !p)}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-cream px-4 py-2 text-sm font-semibold text-navy-900 ring-1 ring-navy-900/10"
            >
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {playing ? t({ en: "Pause", mr: "थांबवा" }) : t({ en: "Play", mr: "सुरू करा" })}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function OralCancerCheck() {
  const { t } = useLang();
  const [checked, setChecked] = useState<number[]>([]);
  return (
    <section className="px-4 pb-24 sm:px-6">
      <Reveal className="mx-auto grid max-w-6xl gap-8 overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#2a0f08] via-navy-950 to-navy-900 p-8 text-white sm:p-12 lg:grid-cols-2">
        <div>
          <ShieldAlert className="h-10 w-10 text-gold-300" />
          <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">
            {t({ en: "Oral cancer awareness", mr: "तोंडाच्या कॅन्सरबाबत जागरूकता" })}
          </h2>
          <p className="mt-4 text-white/70">
            {t({
              en: "Tobacco, gutkha and areca nut use are major risk factors. Early examination of any suspicious change matters. Tick anything you have noticed.",
              mr: "तंबाखू, गुटखा व सुपारी हे प्रमुख धोके आहेत. कोणताही संशयास्पद बदल लवकर तपासणे महत्त्वाचे आहे. तुम्हाला जाणवलेले पर्याय निवडा.",
            })}
          </p>
          <AnimatePresence>
            {checked.length > 0 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-6 overflow-hidden rounded-2xl bg-gold-400 p-5 text-navy-950"
              >
                <p className="font-semibold">
                  {t({
                    en: "Please book an oral examination soon. Only a clinical check can tell what the change means.",
                    mr: "कृपया लवकर तोंडाची तपासणी करून घ्या. बदलाचा अर्थ केवळ प्रत्यक्ष तपासणीतूनच कळू शकतो.",
                  })}
                </p>
                <a href={telHref(clinics.dental.mobile)} className="mt-3 inline-flex items-center gap-2 rounded-full bg-navy-950 px-4 py-2 text-sm font-semibold text-white">
                  <Phone className="h-4 w-4" /> {clinics.dental.mobile}
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <ul className="space-y-3">
          {oralCancerSigns.map((s, i) => {
            const on = checked.includes(i);
            return (
              <li key={i}>
                <button
                  onClick={() => setChecked((c) => (on ? c.filter((x) => x !== i) : [...c, i]))}
                  aria-pressed={on}
                  className={`flex w-full items-center gap-4 rounded-2xl p-4 text-left transition ${on ? "bg-white text-navy-950" : "glass hover:bg-white/15"}`}
                >
                  <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg ${on ? "bg-gold-400" : "ring-2 ring-white/30"}`}>
                    {on && <Check className="h-4 w-4" />}
                  </span>
                  {t(s)}
                </button>
              </li>
            );
          })}
        </ul>
      </Reveal>
    </section>
  );
}

export function DentalFaq() {
  return (
    <section className="relative px-4 pb-8 pt-10 sm:px-6">
      <FloatingIcons kind="tooth" />
      <div className="relative mx-auto max-w-3xl">
        <SectionHeading eyebrow={{ en: "Dental FAQ", mr: "दंत उपचार प्रश्न" }} title={{ en: "Common questions", mr: "नेहमीचे प्रश्न" }} />
        <Faq items={dentalFaqs} />
      </div>
    </section>
  );
}
