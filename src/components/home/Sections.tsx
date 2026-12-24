"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Eye, Smile, MoveHorizontal, MapPin, Phone, Navigation } from "lucide-react";
import { eyeServices } from "@/content/eye";
import { dentalServices } from "@/content/dental";
import { facilities, journey } from "@/content/common";
import { clinics, site, telHref, type L } from "@/lib/site";
import { useLang } from "@/lib/i18n";
import { Reveal, SectionHeading } from "@/components/ui/primitives";

/* ------------------------------------------------------------------ */
export function ServiceMarquee() {
  const { t } = useLang();
  const items = [...eyeServices.map((s) => ({ s, k: "e" })), ...dentalServices.map((s) => ({ s, k: "d" }))];
  return (
    <section aria-label="Services" className="relative -mt-6 overflow-hidden py-6">
      <div className="flex w-max animate-marquee gap-3 hover:[animation-play-state:paused]">
        {[...items, ...items].map(({ s, k }, i) => (
          <Link
            key={i}
            href={`/${k === "e" ? "eye" : "dental"}-care#${s.id}`}
            className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium ring-1 transition hover:-translate-y-0.5 ${
              k === "e" ? "bg-navy-900 text-white ring-navy-700" : "bg-white text-navy-900 ring-gold-300"
            }`}
          >
            <s.icon className={`h-4 w-4 ${k === "e" ? "text-iris" : "text-gold-500"}`} />
            {t(s.title)}
          </Link>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/** Drag the divider to move between the eye clinic and the dental clinic. */
export function SplitClinics() {
  const { t } = useLang();
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-120px" });

  // A one-time "wiggle" so visitors notice the handle can be dragged.
  useEffect(() => {
    if (!inView) return;
    let stopped = false;
    const run = async () => {
      for (const [a, b] of [
        [50, 32],
        [32, 68],
        [68, 50],
      ]) {
        if (stopped) return;
        await animate(a, b, { duration: 1, ease: "easeInOut", onUpdate: (v) => !stopped && setPos(v) });
      }
    };
    run();
    return () => {
      stopped = true;
    };
  }, [inView]);

  const move = (clientX: number) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setPos(Math.min(92, Math.max(8, ((clientX - r.left) / r.width) * 100)));
  };

  return (
    <section className="px-4 py-24 sm:px-6">
      <SectionHeading
        eyebrow={{ en: "Two clinics · One address", mr: "दोन दवाखाने · एकच पत्ता" }}
        title={{ en: "Slide between sight and smile", mr: "दृष्टी आणि हास्य – सरकवून पहा" }}
        subtitle={{
          en: "Drag the golden handle to explore what each clinic offers.",
          mr: "प्रत्येक दवाखान्यातील सेवा पाहण्यासाठी सोनेरी हँडल सरकवा.",
        }}
      />
      <div
        ref={ref}
        className="relative mx-auto hidden h-[720px] max-w-6xl cursor-ew-resize select-none overflow-hidden rounded-[2.5rem] shadow-[0_40px_100px_-50px_rgba(10,26,63,0.6)] md:block lg:h-[560px]"
        onPointerMove={(e) => e.buttons === 1 && move(e.clientX)}
        onPointerDown={(e) => move(e.clientX)}
        onTouchMove={(e) => move(e.touches[0].clientX)}
      >
        {/* Dental (base layer) */}
        <div className="absolute inset-0 bg-gradient-to-br from-gold-50 via-cream to-gold-100">
          <div aria-hidden className="absolute inset-0 bg-grid-dark" />
          <div className="relative ml-auto flex h-full w-1/2 flex-col items-end justify-center p-14 text-right">
            {/* file on disk: public/images/teeth implant.jpeg; scaled up to trim its white margin, multiply hides its white background */}
            <div className="relative mb-4 h-[140px] shrink-0 w-[140px] overflow-hidden mix-blend-multiply">
              <Image src="/images/teeth%20implant.jpeg" alt="" fill sizes="203px" draggable={false} className="scale-[1.45] object-cover" />
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">{t(clinics.dental.name)}</p>
            <h3 className="mt-2 font-display text-3xl font-bold text-navy-900 sm:text-4xl">{t(clinics.dental.doctor)}</h3>
            <ul className="mt-5 flex max-w-md flex-wrap justify-end gap-2">
              {dentalServices.slice(0, 9).map((s) => (
                <li key={s.id} className="rounded-full bg-white px-3 py-1 text-xs font-medium text-navy-900 ring-1 ring-gold-300/70">
                  {t(s.title)}
                </li>
              ))}
            </ul>
            <Link href="/dental-care" className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white">
              {t({ en: "Dental care", mr: "दंत उपचार" })} <ArrowUpRight className="h-4 w-4 text-gold-300" />
            </Link>
          </div>
        </div>

        {/* Eye (clipped top layer) */}
        <div className="absolute inset-0 bg-navy-950 text-white" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <div aria-hidden className="absolute inset-0 bg-grid" />
          <div aria-hidden className="absolute -left-20 -top-20 h-80 w-80 rounded-full bg-iris/30 blur-3xl" />
          <div className="relative flex h-full w-1/2 flex-col justify-center p-14">
            {/* file on disk: public/images/I.png (capital I) */}
            <Image src="/images/I.png" alt="" width={1713} height={918} sizes="210px" draggable={false} className="mb-4 h-auto w-[210px] rounded-2xl" />
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">{t(clinics.eye.name)}</p>
            <h3 className="mt-2 font-display text-3xl font-bold sm:text-4xl">{t(clinics.eye.doctor)}</h3>
            <ul className="mt-5 flex max-w-md flex-wrap gap-2">
              {eyeServices.map((s) => (
                <li key={s.id} className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium ring-1 ring-white/15">
                  {t(s.title)}
                </li>
              ))}
            </ul>
            <Link href="/eye-care" className="mt-6 inline-flex w-fit items-center gap-1.5 rounded-full bg-gold-400 px-5 py-2.5 text-sm font-semibold text-navy-950">
              {t({ en: "Eye care", mr: "नेत्र उपचार" })} <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* handle */}
        <div className="absolute inset-y-0 z-10 w-0.5 bg-gradient-to-b from-gold-200 via-gold-400 to-gold-200" style={{ left: `${pos}%` }}>
          <button
            type="button"
            aria-label="Drag to compare clinics"
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") setPos((p) => Math.max(8, p - 5));
              if (e.key === "ArrowRight") setPos((p) => Math.min(92, p + 5));
            }}
            className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-gradient-to-br from-gold-200 to-gold-500 text-navy-950 shadow-[0_0_0_6px_rgba(255,255,255,0.35),0_10px_30px_rgba(0,0,0,0.35)]"
          >
            <MoveHorizontal className="h-6 w-6" />
          </button>
        </div>
      </div>
      <div className="mx-auto grid max-w-xl gap-4 md:hidden">
        <div className="relative overflow-hidden rounded-[2rem] bg-navy-950 p-7 text-white">
          <Image src="/images/I.png" alt="" width={1713} height={918} sizes="180px" className="mb-3 h-auto w-[180px] rounded-2xl" />
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">{t(clinics.eye.name)}</p>
          <h3 className="mt-1 font-display text-2xl font-bold">{t(clinics.eye.doctor)}</h3>
          <Link href="/eye-care" className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-gold-400 px-4 py-2 text-sm font-semibold text-navy-950">
            {t({ en: "Eye care", mr: "नेत्र उपचार" })} <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-gold-50 to-gold-100 p-7">
          <div className="relative mb-3 h-[96px] w-[96px] overflow-hidden mix-blend-multiply">
            <Image src="/images/teeth%20implant.jpeg" alt="" fill sizes="139px" draggable={false} className="scale-[1.45] object-cover" />
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">{t(clinics.dental.name)}</p>
          <h3 className="mt-1 font-display text-2xl font-bold text-navy-900">{t(clinics.dental.doctor)}</h3>
          <Link href="/dental-care" className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-navy-900 px-4 py-2 text-sm font-semibold text-white">
            {t({ en: "Dental care", mr: "दंत उपचार" })} <ArrowUpRight className="h-4 w-4 text-gold-300" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
function SpotlightCard({ children, className = "", href }: { children: React.ReactNode; className?: string; href: string }) {
  const [p, setP] = useState({ x: 50, y: 50 });
  return (
    <Link
      href={href}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setP({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
      }}
      className={`group relative block overflow-hidden rounded-3xl p-6 transition duration-300 hover:-translate-y-1 ${className}`}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: `radial-gradient(260px circle at ${p.x}% ${p.y}%, rgba(235,199,92,0.28), transparent 60%)` }}
      />
      <span className="relative block">{children}</span>
    </Link>
  );
}

export function CareConstellation() {
  const { t } = useLang();
  const [tab, setTab] = useState<"eye" | "dental">("eye");
  const list = tab === "eye" ? eyeServices : dentalServices;
  return (
    <section className="relative overflow-hidden bg-white px-4 py-24 sm:px-6">
      <div aria-hidden className="absolute inset-0 bg-grid-dark opacity-60" />
      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          eyebrow={{ en: "What we treat", mr: "आम्ही काय उपचार करतो" }}
          title={{ en: "Every service, one tap away", mr: "प्रत्येक सेवा, एका क्लिकवर" }}
          subtitle={{
            en: "Switch between clinics and open any service to learn what it involves.",
            mr: "दवाखाना निवडा आणि कोणत्याही सेवेची सविस्तर माहिती पहा.",
          }}
        />
        <div className="mb-10 flex justify-center">
          <div className="relative flex rounded-full bg-navy-900/5 p-1.5 ring-1 ring-navy-900/10">
            {(
              [
                { id: "eye", icon: Eye, label: { en: "Eye Clinic", mr: "नेत्रालय" }, n: eyeServices.length },
                { id: "dental", icon: Smile, label: { en: "Dental Clinic", mr: "दंत चिकित्सालय" }, n: dentalServices.length },
              ] as const
            ).map((o) => (
              <button
                key={o.id}
                onClick={() => setTab(o.id)}
                className={`relative flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                  tab === o.id ? "text-white" : "text-navy-900/70"
                }`}
              >
                {tab === o.id && (
                  <motion.span layoutId="care-tab" className="absolute inset-0 rounded-full bg-navy-900 shadow-lg" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
                )}
                <o.icon className={`relative h-4 w-4 ${tab === o.id ? "text-gold-300" : ""}`} />
                <span className="relative">{t(o.label)}</span>
                <span className={`relative rounded-full px-1.5 text-[10px] ${tab === o.id ? "bg-gold-400 text-navy-950" : "bg-navy-900/10"}`}>{o.n}</span>
              </button>
            ))}
          </div>
        </div>

        <motion.div key={tab} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((s, i) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: i * 0.04, duration: 0.45 }}
              className={i === 0 ? "sm:col-span-2 sm:row-span-2" : ""}
            >
              <SpotlightCard
                href={`/${tab}-care#${s.id}`}
                className={`h-full ${
                  i === 0
                    ? tab === "eye"
                      ? "bg-gradient-to-br from-navy-900 to-navy-700 text-white"
                      : "bg-gradient-to-br from-gold-300 to-gold-500 text-navy-950"
                    : "bg-cream ring-1 ring-navy-900/5"
                }`}
              >
                <span
                  className={`grid h-12 w-12 place-items-center rounded-2xl ${
                    i === 0 ? "bg-white/15" : tab === "eye" ? "bg-navy-900 text-iris" : "bg-white text-gold-600"
                  }`}
                >
                  <s.icon className="h-6 w-6" />
                </span>
                <span className={`mt-5 block font-display font-bold ${i === 0 ? "text-2xl sm:text-3xl" : "text-lg"}`}>{t(s.title)}</span>
                <span className={`mt-2 block text-sm ${i === 0 ? "opacity-80" : "text-navy-900/60"}`}>{t(s.short)}</span>
                {i === 0 && <span className="mt-4 block max-w-md text-sm opacity-75">{t(s.about)}</span>}
                <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold opacity-70 transition group-hover:opacity-100">
                  {t({ en: "Learn more", mr: "अधिक माहिती" })}
                  <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </SpotlightCard>
            </motion.div>
          ))}
          {(() => {
            const rem = (4 - ((list.length + 3) % 4)) % 4;
            if (!rem) return null;
            const c = clinics[tab];
            return (
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: list.length * 0.04 }}
                className={rem === 2 ? "sm:col-span-2" : rem === 3 ? "sm:col-span-2 lg:col-span-3" : ""}
              >
                <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-navy-950 p-6 text-white">
                  <div aria-hidden className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gold-400/30 blur-2xl" />
                  <p className="relative font-display text-xl font-bold">
                    {t({ en: "Not sure what you need?", mr: "कोणता उपचार लागेल याची खात्री नाही?" })}
                  </p>
                  <p className="relative mt-2 text-sm text-white/65">
                    {t({ en: "Call the clinic and we'll guide you to the right consultation.", mr: "दवाखान्याला फोन करा, योग्य तपासणीसाठी आम्ही मार्गदर्शन करू." })}
                  </p>
                  <a href={telHref(c.mobile)} className="relative mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-gold-400 px-4 py-2 text-sm font-semibold text-navy-950">
                    <Phone className="h-4 w-4" /> {c.mobile}
                  </a>
                </div>
              </motion.div>
            );
          })()}
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
export function Journey() {
  const { t } = useLang();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const width = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  return (
    <section className="relative overflow-hidden bg-navy-950 px-4 py-24 text-white sm:px-6">
      <div aria-hidden className="absolute inset-0 bg-grid" />
      <div className="relative mx-auto max-w-7xl" ref={ref}>
        <SectionHeading
          dark
          eyebrow={{ en: "Your visit", mr: "तुमची भेट" }}
          title={{ en: "A calm, clear path from first call to follow-up", mr: "पहिल्या फोनपासून पुढील तपासणीपर्यंत स्पष्ट मार्ग" }}
        />
        <div className="relative">
          <div className="absolute left-0 right-0 top-7 hidden h-0.5 bg-white/10 lg:block" />
          <motion.div style={{ width }} className="absolute left-0 top-7 hidden h-0.5 bg-gradient-to-r from-gold-300 to-gold-500 lg:block" />
          <ol className="grid gap-6 lg:grid-cols-5">
            {journey.map((j, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <li className="relative">
                  <span className="relative z-10 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-gold-300 to-gold-500 font-display text-xl font-bold text-navy-950 shadow-[0_0_30px_rgba(235,199,92,0.4)]">
                    {i + 1}
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold">{t(j.title)}</h3>
                  <p className="mt-2 text-sm text-white/65">{t(j.text)}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
export function FacilitiesBento() {
  const { t } = useLang();
  const span = { lg: "sm:col-span-2 sm:row-span-2", md: "sm:col-span-2", sm: "" } as const;
  return (
    <section className="px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow={{ en: "Facilities", mr: "सुविधा" }}
          title={{ en: "Everything you need, under one roof", mr: "आवश्यक सर्व काही, एकाच छताखाली" }}
        />
        <div className="grid auto-rows-[minmax(150px,auto)] gap-4 sm:grid-cols-4">
          {facilities.map((f, i) => (
            <Reveal key={i} delay={i * 0.05} className={span[f.size]}>
              <div
                className={`group relative h-full overflow-hidden rounded-3xl p-6 ring-1 transition hover:-translate-y-1 ${
                  f.size === "lg" ? "bg-navy-900 text-white ring-navy-800" : "bg-white ring-navy-900/5 hover:ring-gold-400/60"
                }`}
              >
                {f.size === "lg" && <div aria-hidden className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-gold-400/25 blur-3xl" />}
                <f.icon className={`h-8 w-8 ${f.size === "lg" ? "text-gold-300" : "text-gold-500"}`} />
                <h3 className={`mt-4 font-display font-bold ${f.size === "lg" ? "text-3xl" : "text-lg"}`}>{t(f.title)}</h3>
                <p className={`mt-2 text-sm ${f.size === "lg" ? "text-white/70" : "text-navy-900/60"}`}>{t(f.text)}</p>
                <span
                  className={`absolute right-5 top-5 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                    f.size === "lg" ? "bg-white/10 text-gold-300" : "bg-gold-50 text-gold-600"
                  }`}
                >
                  {f.dept === "eye" ? t({ en: "Eye", mr: "डोळे" }) : f.dept === "dental" ? t({ en: "Dental", mr: "दात" }) : t({ en: "Both", mr: "दोन्ही" })}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/facilities" className="inline-flex items-center gap-1.5 font-semibold text-navy-900 hover:text-gold-600">
            {t({ en: "See all facilities", mr: "सर्व सुविधा पहा" })} <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
// Profile details shown only on the full doctor cards (doctors page).
const doctorProfiles: Record<"eye" | "dental", { role: L; qualifications: L; college: L; registration: string; alsoOffers: L[] }> = {
  eye: {
    role: clinics.eye.role,
    qualifications: { en: "MBBS, MS", mr: "एमबीबीएस, एमएस" },
    college: { en: "Government Medical College & Hospital, Aurangabad", mr: "शासकीय वैद्यकीय महाविद्यालय व रुग्णालय, औरंगाबाद" },
    registration: "76044",
    alsoOffers: [],
  },
  dental: {
    role: { en: "Dental Surgeon, Cosmetic & Aesthetic Dentist", mr: "दंत चिकित्सक, कॉस्मेटिक व एस्थेटिक डेंटिस्ट" },
    qualifications: { en: "BDS", mr: "बीडीएस" },
    college: { en: "Government Dental College & Hospital, Mumbai", mr: "शासकीय दंत महाविद्यालय व रुग्णालय, मुंबई" },
    registration: "A-7401",
    alsoOffers: [{ en: "Smile Designing & Aligners", mr: "स्माईल डिझायनिंग व अलाइनर्स" }],
  },
};

export function DoctorCard({ dept, detailed = false }: { dept: "eye" | "dental"; detailed?: boolean }) {
  const { t } = useLang();
  const c = clinics[dept];
  const profile = doctorProfiles[dept];
  const initials = dept === "eye" ? "VK" : "MK";
  const eye = dept === "eye";
  return (
    <div className={`group relative overflow-hidden rounded-[2rem] p-8 ${eye ? "bg-navy-900 text-white" : "bg-white text-navy-900 ring-1 ring-navy-900/5"}`}>
      <div aria-hidden className={`absolute -right-16 -top-16 h-56 w-56 rounded-full blur-3xl ${eye ? "bg-iris/40" : "bg-gold-300/40"}`} />
      <div className="relative flex items-center gap-5">
        <div className="relative">
          <span aria-hidden className={`absolute -inset-1.5 rounded-full ${eye ? "bg-gradient-to-br from-iris to-gold-400" : "bg-gradient-to-br from-gold-300 to-gold-600"} animate-spin-slow`} style={{ maskImage: "radial-gradient(farthest-side, transparent calc(100% - 3px), #000 calc(100% - 2px))", WebkitMaskImage: "radial-gradient(farthest-side, transparent calc(100% - 3px), #000 calc(100% - 2px))" }} />
          <span className={`grid h-20 w-20 place-items-center rounded-full font-display text-2xl font-bold ${eye ? "bg-white text-navy-900" : "bg-navy-900 text-gold-300"}`}>
            {initials}
          </span>
        </div>
        <div>
          <p className={`text-xs font-semibold uppercase tracking-[0.18em] ${eye ? "text-gold-300" : "text-gold-600"}`}>{t(detailed ? profile.role : c.role)}</p>
          <h3 className="mt-1 font-display text-2xl font-bold">{t(c.doctor)}</h3>
          <p className={`text-sm ${eye ? "text-white/65" : "text-navy-900/60"}`}>{t(c.name)}</p>
          {detailed && (
            <>
              <p className="mt-2 text-sm font-semibold">{t(profile.qualifications)}</p>
              <p className={`text-sm ${eye ? "text-white/65" : "text-navy-900/60"}`}>{t(profile.college)}</p>
              <p className={`mt-1 text-xs ${eye ? "text-white/65" : "text-navy-900/60"}`}>
                {t({ en: "Reg. No.", mr: "नोंदणी क्र." })} {profile.registration}
              </p>
            </>
          )}
        </div>
      </div>
      {detailed && (
        <ul className="relative mt-6 flex flex-wrap gap-2">
          {[...(eye ? eyeServices : dentalServices).map((s) => s.title), ...profile.alsoOffers].map((title) => (
            <li key={title.en} className={`rounded-full px-3 py-1 text-xs ${eye ? "bg-white/10 ring-1 ring-white/15" : "bg-cream ring-1 ring-gold-300/60"}`}>
              {t(title)}
            </li>
          ))}
        </ul>
      )}
      <div className="relative mt-7 flex flex-wrap gap-3">
        <a
          href={telHref(c.mobile)}
          className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${eye ? "bg-gold-400 text-navy-950" : "bg-navy-900 text-white"}`}
        >
          <Phone className="h-4 w-4" /> {c.mobile}
        </a>
        {!detailed && (
          <Link href="/doctors" className={`inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-semibold ring-1 ${eye ? "ring-white/25" : "ring-navy-900/15"}`}>
            {t({ en: "Profile", mr: "माहिती" })} <ArrowUpRight className="h-4 w-4" />
          </Link>
        )}
      </div>
    </div>
  );
}

export function DoctorsPreview() {
  return (
    <section className="bg-gradient-to-b from-cream to-white px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow={{ en: "Meet the doctors", mr: "आमचे डॉक्टर" }}
          title={{ en: "Two doctors. One family practice.", mr: "दोन डॉक्टर. एक कौटुंबिक दवाखाना." }}
        />
        <div className="grid gap-6 md:grid-cols-2">
          <Reveal>
            <DoctorCard dept="eye" />
          </Reveal>
          <Reveal delay={0.1}>
            <DoctorCard dept="dental" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
export function VisitSection() {
  const { t } = useLang();
  return (
    <section className="px-4 pb-24 sm:px-6">
      <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2.5rem] bg-white shadow-[0_40px_100px_-50px_rgba(10,26,63,0.5)] ring-1 ring-navy-900/5 lg:grid-cols-5">
        <div className="relative p-8 sm:p-12 lg:col-span-2">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">{t({ en: "Visit us", mr: "आम्हाला भेट द्या" })}</span>
          <h2 className="mt-3 font-display text-3xl font-bold text-navy-900 sm:text-4xl">{t({ en: "Find us at Gandhi Chauk", mr: "गांधी चौक येथे भेटा" })}</h2>
          <p className="mt-5 flex gap-3 text-navy-900/70">
            <MapPin className="mt-1 h-5 w-5 shrink-0 text-gold-500" />
            {t(site.address.full)}
          </p>
          <div className="mt-6 space-y-3">
            {[
              { label: t({ en: "Eye clinic (landline)", mr: "नेत्रालय (लँडलाइन)" }), n: clinics.eye.landline },
              { label: t({ en: "Eye clinic (mobile)", mr: "नेत्रालय (मोबाइल)" }), n: clinics.eye.mobile },
              { label: t({ en: "Dental clinic", mr: "दंत चिकित्सालय" }), n: clinics.dental.mobile },
            ].map((p) => (
              <a key={p.n} href={telHref(p.n)} className="flex items-center justify-between rounded-2xl bg-cream px-4 py-3 transition hover:bg-gold-50">
                <span className="text-sm text-navy-900/60">{p.label}</span>
                <span className="font-semibold text-navy-900">{p.n}</span>
              </a>
            ))}
          </div>
          <a
            href={site.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-navy-900 px-5 py-3 text-sm font-semibold text-white"
          >
            <Navigation className="h-4 w-4 text-gold-300" /> {t({ en: "Open in Google Maps", mr: "गूगल मॅपवर उघडा" })}
          </a>
        </div>
        <div className="relative min-h-[360px] lg:col-span-3">
          <iframe
            title="Kendre's Eye & Dental Clinic location map"
            src={site.mapsEmbed}
            className="absolute inset-0 h-full w-full grayscale-[30%]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
