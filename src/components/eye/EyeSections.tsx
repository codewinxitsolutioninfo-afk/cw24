"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Glasses, Pill, Siren, Sparkles } from "lucide-react";
import { eyeFaqs, eyeFaqTopics, eyeHotspots, eyeServices, symptomNavigator } from "@/content/eye";
import { useLang } from "@/lib/i18n";
import { Reveal, SectionHeading } from "@/components/ui/primitives";
import { FloatingIcons } from "@/components/ui/FloatingIcons";
import ServiceExplorer from "@/components/ui/ServiceExplorer";

/* Interactive cross-section of the eye */
export function EyeMap() {
  const { t } = useLang();
  const [active, setActive] = useState(eyeHotspots[0].id);
  const spot = eyeHotspots.find((h) => h.id === active)!;
  const service = eyeServices.find((s) => s.id === spot.service)!;

  return (
    <section className="relative overflow-hidden bg-white px-4 py-24 sm:px-6">
      <div aria-hidden className="absolute inset-0 bg-grid-dark opacity-50" />
      <FloatingIcons kind="eye" />
      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          eyebrow={{ en: "Explore the eye", mr: "डोळा जाणून घ्या" }}
          title={{ en: "Tap a part of the eye to see how we care for it", mr: "डोळ्याच्या भागावर क्लिक करा आणि संबंधित उपचार पहा" }}
        />
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="relative rounded-[2.5rem] bg-navy-950 p-4 shadow-2xl sm:p-8">
              <div aria-hidden className="absolute inset-0 rounded-[2.5rem] bg-grid" />
              <svg viewBox="0 0 600 360" className="relative w-full" role="img" aria-label="Diagram of the human eye">
                <defs>
                  <radialGradient id="ball" cx="45%" cy="45%" r="60%">
                    <stop offset="0%" stopColor="#163273" />
                    <stop offset="100%" stopColor="#050d24" />
                  </radialGradient>
                  <linearGradient id="beam" x1="0" x2="1">
                    <stop offset="0%" stopColor="#ebc75c" stopOpacity="0" />
                    <stop offset="40%" stopColor="#ebc75c" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#ebc75c" stopOpacity="0.9" />
                  </linearGradient>
                </defs>
                {/* light rays */}
                {[150, 180, 210].map((y, i) => (
                  <motion.line
                    key={y}
                    x1="0"
                    y1={y}
                    x2="205"
                    y2={180 + (y - 180) * 0.45}
                    stroke="url(#beam)"
                    strokeWidth="2"
                    strokeDasharray="6 8"
                    animate={{ strokeDashoffset: [0, -28] }}
                    transition={{ duration: 1.2, repeat: Infinity, ease: "linear", delay: i * 0.1 }}
                  />
                ))}
                {[150, 210].map((y) => (
                  <motion.line
                    key={`r${y}`}
                    x1="205"
                    y1={180 + (y - 180) * 0.45}
                    x2="470"
                    y2="180"
                    stroke="#ebc75c"
                    strokeOpacity="0.6"
                    strokeWidth="1.5"
                    strokeDasharray="6 8"
                    animate={{ strokeDashoffset: [0, -28] }}
                    transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
                  />
                ))}
                {/* muscles */}
                <rect x="250" y="14" width="170" height="18" rx="9" fill="#7c2d12" opacity="0.8" />
                <rect x="250" y="328" width="170" height="18" rx="9" fill="#7c2d12" opacity="0.8" />
                {/* eyeball */}
                <circle cx="330" cy="180" r="150" fill="url(#ball)" stroke="#e8eef9" strokeWidth="6" />
                {/* retina */}
                <path d="M 400 48 A 140 140 0 0 1 400 312" fill="none" stroke="#e0b23a" strokeWidth="6" strokeLinecap="round" opacity="0.9" />
                {/* optic nerve */}
                <path d="M478 160 L590 150 L590 210 L478 200 Z" fill="#c9971c" opacity="0.7" />
                {/* cornea */}
                <path d="M 190 90 Q 130 180 190 270" fill="rgba(125,196,255,0.18)" stroke="#7cc4ff" strokeWidth="5" />
                {/* iris */}
                <line x1="196" y1="110" x2="196" y2="155" stroke="#1d6fe0" strokeWidth="8" strokeLinecap="round" />
                <line x1="196" y1="205" x2="196" y2="250" stroke="#1d6fe0" strokeWidth="8" strokeLinecap="round" />
                {/* lens */}
                <ellipse cx="212" cy="180" rx="16" ry="44" fill="rgba(255,255,255,0.75)" stroke="#fff" strokeWidth="2" />
                {/* tear sac */}
                <path d="M110 290 q8 -14 16 0 q4 20 -8 26 q-12 -6 -8 -26z" fill="#7cc4ff" opacity="0.8" />
                <path d="M118 316 L118 350" stroke="#7cc4ff" strokeWidth="4" strokeLinecap="round" />

                {eyeHotspots.map((h) => {
                  const on = h.id === active;
                  return (
                    <g
                      key={h.id}
                      role="button"
                      tabIndex={0}
                      aria-label={t(h.part)}
                      onClick={() => setActive(h.id)}
                      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setActive(h.id)}
                      className="cursor-pointer outline-none"
                    >
                      <motion.circle
                        cx={h.x}
                        cy={h.y}
                        r="16"
                        fill="#ebc75c"
                        animate={{ r: on ? [14, 26, 14] : [12, 18, 12], opacity: on ? [0.6, 0, 0.6] : [0.4, 0, 0.4] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                      <circle cx={h.x} cy={h.y} r={on ? 10 : 7} fill={on ? "#ebc75c" : "#fff"} stroke="#0a1a3f" strokeWidth="2.5" />
                    </g>
                  );
                })}
              </svg>
            </div>
          </Reveal>

          <div className="lg:col-span-5">
            <div className="mb-5 flex flex-wrap gap-2">
              {eyeHotspots.map((h) => (
                <button
                  key={h.id}
                  onClick={() => setActive(h.id)}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                    h.id === active ? "bg-navy-900 text-gold-300" : "bg-cream text-navy-900/70 ring-1 ring-navy-900/10"
                  }`}
                >
                  {t(h.part)}
                </button>
              ))}
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="rounded-[2rem] bg-cream p-8 ring-1 ring-navy-900/5"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">{t(spot.part)}</p>
                <p className="mt-3 font-display text-2xl font-bold text-navy-900">{t(spot.text)}</p>
                <div className="mt-6 flex items-center gap-4 rounded-2xl bg-white p-4">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-navy-900 text-gold-300">
                    <service.icon className="h-6 w-6" />
                  </span>
                  <div className="flex-1">
                    <p className="font-semibold text-navy-900">{t(service.title)}</p>
                    <p className="text-sm text-navy-900/60">{t(service.short)}</p>
                  </div>
                </div>
                <a href={`#${service.id}`} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 hover:text-gold-600">
                  {t({ en: "Read about this service", mr: "या सेवेबद्दल वाचा" })} <ArrowRight className="h-4 w-4" />
                </a>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

export function EyeServicesSection() {
  return (
    <section className="relative px-4 py-24 sm:px-6">
      <FloatingIcons kind="eye" />
      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          eyebrow={{ en: "Available facilities", mr: "उपलब्ध सुविधा" }}
          title={{ en: "Eye services at Tejal Netralaya", mr: "तेजल नेत्रालयातील नेत्र सेवा" }}
          subtitle={{ en: "Select a service to see what it involves.", mr: "सेवा निवडा आणि सविस्तर माहिती पहा." }}
        />
        <ServiceExplorer services={eyeServices} theme="eye" />
      </div>
    </section>
  );
}

export function SymptomNavigator() {
  const { t } = useLang();
  const [picked, setPicked] = useState<number[]>([]);
  const ids = Array.from(new Set(picked.flatMap((i) => symptomNavigator[i].services)));
  const matches = eyeServices.filter((s) => ids.includes(s.id));

  return (
    <section className="relative overflow-hidden bg-navy-950 px-4 py-24 text-white sm:px-6">
      <div aria-hidden className="absolute inset-0 bg-grid" />
      <div aria-hidden className="absolute right-0 top-0 h-96 w-96 rounded-full bg-iris/30 blur-3xl" />
      <FloatingIcons kind="eye" dark />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          dark
          eyebrow={{ en: "Symptom guide", mr: "लक्षण मार्गदर्शक" }}
          title={{ en: "Not sure which check-up you need?", mr: "कोणती तपासणी लागेल याची खात्री नाही?" }}
          subtitle={{
            en: "Pick what you are experiencing. We'll point you to the related consultation. This is a guide, not a diagnosis.",
            mr: "तुम्हाला काय जाणवते ते निवडा. संबंधित तपासणी आम्ही सुचवू. हे केवळ मार्गदर्शन आहे, निदान नाही.",
          }}
        />
        <div className="flex flex-wrap justify-center gap-3">
          {symptomNavigator.map((s, i) => {
            const on = picked.includes(i);
            return (
              <motion.button
                key={i}
                whileTap={{ scale: 0.94 }}
                onClick={() => setPicked((p) => (on ? p.filter((x) => x !== i) : [...p, i]))}
                aria-pressed={on}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                  on ? "bg-gold-400 text-navy-950 shadow-[0_0_24px_rgba(235,199,92,0.5)]" : "bg-white/10 text-white ring-1 ring-white/20 hover:bg-white/15"
                }`}
              >
                {t(s.symptom)}
              </motion.button>
            );
          })}
        </div>
        <div className="mt-12 min-h-[140px]">
          <AnimatePresence mode="popLayout">
            {matches.length === 0 ? (
              <motion.p key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center text-white/50">
                <Sparkles className="mx-auto mb-2 h-6 w-6 text-gold-300" />
                {t({ en: "Select one or more symptoms above", mr: "वरीलपैकी एक किंवा अधिक लक्षणे निवडा" })}
              </motion.p>
            ) : (
              <motion.div key="list" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {matches.map((s) => (
                  <motion.a
                    layout
                    key={s.id}
                    href={`#${s.id}`}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="group flex items-center gap-4 rounded-2xl glass p-5 transition hover:bg-white/15"
                  >
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-iris to-navy-700">
                      <s.icon className="h-6 w-6" />
                    </span>
                    <span className="flex-1">
                      <span className="block font-semibold">{t(s.title)}</span>
                      <span className="text-xs text-white/60">{t(s.short)}</span>
                    </span>
                    <ArrowRight className="h-4 w-4 text-gold-300 transition group-hover:translate-x-1" />
                  </motion.a>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <p className="mt-10 flex items-start justify-center gap-2 text-center text-sm text-white/60">
          <Siren className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
          {t({
            en: "Sudden loss of vision, severe pain or a chemical injury needs urgent care – contact the clinic or nearest emergency service immediately.",
            mr: "अचानक दृष्टी जाणे, तीव्र वेदना किंवा रसायनामुळे इजा झाल्यास तातडीने उपचार आवश्यक – लगेच दवाखाना किंवा जवळच्या आपत्कालीन सेवेशी संपर्क साधा.",
          })}
        </p>
      </div>
    </section>
  );
}

export function OpticalMedical() {
  const { t } = useLang();
  const cards = [
    {
      icon: Glasses,
      title: { en: "Optical Shop", mr: "ऑप्टिकल शॉप" },
      text: {
        en: "Choose frames and lenses right after your eye test. Staff can help you pick a frame that fits comfortably and suits your prescription.",
        mr: "नेत्र तपासणीनंतर लगेच फ्रेम व लेन्स निवडा. तुमच्या नंबरला योग्य व आरामदायी फ्रेम निवडण्यास कर्मचारी मदत करतात.",
      },
    },
    {
      icon: Pill,
      title: { en: "Medical Shop", mr: "मेडिकल शॉप" },
      text: {
        en: "Prescribed eye drops and medicines are available on the premises, saving you an extra trip.",
        mr: "लिहून दिलेले डोळ्यांचे थेंब व औषधे त्याच ठिकाणी उपलब्ध, त्यामुळे वेगळी धावपळ नाही.",
      },
    },
  ];
  return (
    <section className="px-4 py-24 sm:px-6">
      <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
        {cards.map((c, i) => (
          <Reveal key={i} delay={i * 0.1}>
            <div className="group relative h-full overflow-hidden rounded-[2rem] bg-white p-8 ring-1 ring-navy-900/5 transition hover:-translate-y-1 hover:shadow-2xl">
              <div aria-hidden className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-gold-200/50 blur-2xl transition group-hover:scale-150" />
              <c.icon className="relative h-10 w-10 text-gold-500" />
              <h3 className="relative mt-5 font-display text-2xl font-bold text-navy-900">{t(c.title)}</h3>
              <p className="relative mt-3 text-navy-900/65">{t(c.text)}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* FAQ grouped into topic dropdowns; each topic opens to its questions, each question to its answer */
function EyeFaqDropdowns() {
  const { t } = useLang();
  const uid = useId();
  // Each dropdown opens on its own, so opening one never closes another above it and shifts the page
  const [open, setOpen] = useState<string[]>([eyeFaqTopics[0].id]);
  const toggle = (key: string) => setOpen((keys) => (keys.includes(key) ? keys.filter((k) => k !== key) : [...keys, key]));

  return (
    <div className="space-y-4">
      {eyeFaqTopics.map((topic) => {
        const items = eyeFaqs.filter((f) => f.topic === topic.id);
        const topicOpen = open.includes(topic.id);
        const topicPanel = `${uid}-${topic.id}`;
        return (
          <div
            key={topic.id}
            className={`overflow-hidden rounded-3xl bg-white ring-1 transition duration-300 ${
              topicOpen
                ? "shadow-[0_20px_60px_-30px_rgba(10,26,63,0.35)] ring-gold-400/60"
                : "ring-navy-900/10 hover:ring-gold-400/60"
            }`}
          >
            <h3>
              <button
                type="button"
                onClick={() => toggle(topic.id)}
                aria-expanded={topicOpen}
                aria-controls={topicPanel}
                className="flex w-full items-center gap-4 p-4 text-left sm:px-6 sm:py-5"
              >
                <span
                  className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl transition ${
                    topicOpen ? "bg-navy-900 text-gold-300" : "bg-gold-100 text-gold-600"
                  }`}
                >
                  <topic.icon className="h-6 w-6" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-lg font-bold leading-snug text-navy-900">{t(topic.title)}</span>
                  <span className="mt-0.5 block text-sm text-navy-900/60">
                    {t({ en: `${items.length} questions`, mr: `${items.length.toLocaleString("mr-IN-u-nu-deva")} प्रश्न` })}
                  </span>
                </span>
                <span
                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition ${
                    topicOpen ? "rotate-180 bg-gold-400 text-navy-950" : "bg-navy-900/5 text-navy-900"
                  }`}
                >
                  <ChevronDown className="h-4 w-4" />
                </span>
              </button>
            </h3>
            <div id={topicPanel}>
              <AnimatePresence initial={false}>
                {topicOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <ul className="mx-4 mb-4 divide-y divide-navy-900/10 rounded-2xl bg-cream px-4 sm:mx-6 sm:mb-6 sm:px-5">
                      {items.map((f, i) => {
                        const questionOpen = open.includes(f.q.en);
                        const answerPanel = `${topicPanel}-${i}`;
                        return (
                          <li key={f.q.en}>
                            <button
                              type="button"
                              onClick={() => toggle(f.q.en)}
                              aria-expanded={questionOpen}
                              aria-controls={answerPanel}
                              className="flex w-full items-center justify-between gap-4 py-4 text-left"
                            >
                              <span className="font-semibold text-navy-900">{t(f.q)}</span>
                              <ChevronDown
                                className={`h-5 w-5 shrink-0 text-gold-600 transition ${questionOpen ? "rotate-180" : ""}`}
                              />
                            </button>
                            <div id={answerPanel}>
                              <AnimatePresence initial={false}>
                                {questionOpen && (
                                  <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    className="overflow-hidden"
                                  >
                                    <p className="pb-5 text-navy-900/70">{t(f.a)}</p>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function EyeFaq() {
  const { t } = useLang();
  return (
    <section className="relative px-4 pb-8 pt-10 sm:px-6">
      <FloatingIcons kind="eye" />
      <div className="relative mx-auto max-w-3xl">
        <SectionHeading eyebrow={{ en: "Eye care FAQ", mr: "नेत्र उपचार प्रश्न" }} title={{ en: "Common questions", mr: "नेहमीचे प्रश्न" }} />
        <EyeFaqDropdowns />
        <p className="mt-6 text-center text-sm text-navy-900/50">
          <Link href="/patient-guide" className="underline-offset-2 hover:underline">
            {t({ en: "Read the patient guide →", mr: "रुग्ण मार्गदर्शक वाचा →" })}
          </Link>
        </p>
      </div>
    </section>
  );
}
