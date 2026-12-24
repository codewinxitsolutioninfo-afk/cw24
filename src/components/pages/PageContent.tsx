"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ClipboardList, Eye, HeartPulse, MapPin, MessageCircle, Phone, Siren, Smile, Stethoscope, Send, Clock } from "lucide-react";
import { facilities, patientGuide } from "@/content/common";
import { clinics, site, telHref, waHref, type L } from "@/lib/site";
import { useLang } from "@/lib/i18n";
import { Reveal, SectionHeading } from "@/components/ui/primitives";
import { DoctorCard } from "@/components/home/Sections";

/* ------------------------------ Doctors ------------------------------ */
export function DoctorsContent() {
  const { t } = useLang();
  const values: { icon: typeof Eye; title: L; text: L }[] = [
    {
      icon: Stethoscope,
      title: { en: "Examination first", mr: "आधी तपासणी" },
      text: { en: "Treatment is advised only after a proper clinical examination.", mr: "योग्य तपासणीनंतरच उपचारांचा सल्ला दिला जातो." },
    },
    {
      icon: ClipboardList,
      title: { en: "Options explained", mr: "पर्याय समजावून" },
      text: { en: "Choices, procedure and costs are discussed openly before you decide.", mr: "निर्णयापूर्वी पर्याय, प्रक्रिया व खर्च यांची मोकळी चर्चा." },
    },
    {
      icon: HeartPulse,
      title: { en: "Family-centred", mr: "कुटुंबकेंद्री" },
      text: { en: "Eye and dental care for every age, at one address.", mr: "सर्व वयोगटांसाठी डोळे व दातांचे उपचार, एकाच पत्त्यावर." },
    },
  ];
  return (
    <>
      <section className="px-4 py-24 sm:px-6">
        <div className="mx-auto max-w-6xl space-y-8">
          <Reveal>
            <div id="vishwanath-kendre" className="scroll-mt-28">
              <DoctorCard dept="eye" detailed />
            </div>
          </Reveal>
          <Reveal>
            <div id="meenakshi-kendre" className="scroll-mt-28">
              <DoctorCard dept="dental" detailed />
            </div>
          </Reveal>
          <p className="text-center text-xs text-navy-900/50">
            {t({
              en: "Qualifications and medical council registration details are displayed at the clinic and are available on request.",
              mr: "शैक्षणिक पात्रता व वैद्यकीय परिषद नोंदणी तपशील दवाखान्यात प्रदर्शित आहेत आणि मागणीनुसार उपलब्ध आहेत.",
            })}
          </p>
        </div>
      </section>
      <HelpingHands />
      <section className="bg-white px-4 py-24 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow={{ en: "How we work", mr: "आमची कार्यपद्धती" }} title={{ en: "What you can expect from us", mr: "तुम्ही आमच्याकडून काय अपेक्षा करू शकता" }} />
          <div className="grid gap-6 md:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div className="h-full rounded-[2rem] bg-cream p-8 ring-1 ring-navy-900/5">
                  <v.icon className="h-9 w-9 text-gold-500" />
                  <h3 className="mt-5 font-display text-xl font-bold text-navy-900">{t(v.title)}</h3>
                  <p className="mt-2 text-navy-900/65">{t(v.text)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/* ------------------------------ Facilities ------------------------------ */
export function FacilitiesContent() {
  const { t } = useLang();
  const [filter, setFilter] = useState<"all" | "eye" | "dental">("all");
  const list = facilities.filter((f) => filter === "all" || f.dept === filter || f.dept === "both");
  return (
    <section className="px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex justify-center gap-2">
          {(
            [
              { id: "all", label: { en: "All", mr: "सर्व" } },
              { id: "eye", label: { en: "Eye clinic", mr: "नेत्रालय" } },
              { id: "dental", label: { en: "Dental clinic", mr: "दंत चिकित्सालय" } },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`relative rounded-full px-5 py-2.5 text-sm font-semibold ${filter === f.id ? "text-white" : "bg-white text-navy-900/70 ring-1 ring-navy-900/10"}`}
            >
              {filter === f.id && <motion.span layoutId="fac-filter" className="absolute inset-0 rounded-full bg-navy-900" />}
              <span className="relative">{t(f.label)}</span>
            </button>
          ))}
        </div>
        <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((f) => (
              <motion.div
                layout
                key={f.title.en}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                className="group relative overflow-hidden rounded-[2rem] bg-white p-8 ring-1 ring-navy-900/5 transition hover:shadow-2xl"
              >
                <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-gold-300 to-gold-500 transition-transform duration-500 group-hover:scale-x-100" />
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-navy-900 text-gold-300 transition group-hover:rotate-6">
                  <f.icon className="h-7 w-7" />
                </span>
                <h3 className="mt-6 font-display text-xl font-bold text-navy-900">{t(f.title)}</h3>
                <p className="mt-2 text-navy-900/65">{t(f.text)}</p>
                <span className="mt-5 inline-block rounded-full bg-gold-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold-600">
                  {f.dept === "eye" ? t({ en: "Eye", mr: "डोळे" }) : f.dept === "dental" ? t({ en: "Dental", mr: "दात" }) : t({ en: "Eye & Dental", mr: "डोळे व दात" })}
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------ Patient guide ------------------------------ */
export function PatientGuideContent() {
  const { t } = useLang();
  const tabs: { id: string; icon: typeof Eye; label: L; items: L[] }[] = [
    { id: "before", icon: ClipboardList, label: { en: "Before your visit", mr: "भेटीपूर्वी" }, items: patientGuide.before },
    { id: "eye", icon: Eye, label: { en: "Everyday eye care", mr: "डोळ्यांची रोजची काळजी" }, items: patientGuide.eyeCare },
    { id: "dental", icon: Smile, label: { en: "Everyday dental care", mr: "दातांची रोजची काळजी" }, items: patientGuide.dentalCare },
    { id: "eye-surgery", icon: Eye, label: { en: "After eye surgery", mr: "नेत्र शस्त्रक्रियेनंतर" }, items: patientGuide.afterEyeSurgery },
    { id: "extraction", icon: Smile, label: { en: "After a tooth extraction", mr: "दात काढल्यानंतर" }, items: patientGuide.afterExtraction },
  ];
  const [active, setActive] = useState(tabs[0].id);
  const [done, setDone] = useState<Record<string, boolean>>({});
  const tab = tabs.find((x) => x.id === active)!;
  const count = tab.items.filter((_, i) => done[`${tab.id}-${i}`]).length;

  return (
    <>
      <section className="px-4 py-24 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="sticky top-28 space-y-2">
              {tabs.map((x) => (
                <button
                  key={x.id}
                  onClick={() => setActive(x.id)}
                  className={`flex w-full items-center gap-3 rounded-2xl px-5 py-4 text-left font-semibold transition ${
                    active === x.id ? "bg-navy-900 text-white shadow-xl" : "bg-white text-navy-900/75 ring-1 ring-navy-900/5 hover:ring-gold-300"
                  }`}
                >
                  <x.icon className={`h-5 w-5 ${active === x.id ? "text-gold-300" : "text-gold-500"}`} />
                  {t(x.label)}
                </button>
              ))}
            </div>
          </div>
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                className="rounded-[2rem] bg-white p-8 shadow-[0_30px_80px_-40px_rgba(10,26,63,0.4)] ring-1 ring-navy-900/5 sm:p-10"
              >
                <div className="flex items-center justify-between gap-4">
                  <h2 className="font-display text-2xl font-bold text-navy-900 sm:text-3xl">{t(tab.label)}</h2>
                  <span className="rounded-full bg-gold-50 px-3 py-1 text-sm font-semibold text-gold-600">
                    {count}/{tab.items.length}
                  </span>
                </div>
                <p className="mt-2 text-sm text-navy-900/55">
                  {t({ en: "Tap each item to tick it off as a personal checklist.", mr: "वैयक्तिक तपासणी यादी म्हणून प्रत्येक मुद्द्यावर टिक करा." })}
                </p>
                <ul className="mt-6 space-y-3">
                  {tab.items.map((it, i) => {
                    const key = `${tab.id}-${i}`;
                    const on = !!done[key];
                    return (
                      <li key={key}>
                        <button
                          onClick={() => setDone((d) => ({ ...d, [key]: !on }))}
                          className={`flex w-full items-center gap-4 rounded-2xl p-4 text-left transition ${on ? "bg-gold-50 text-navy-900/60 line-through" : "bg-cream text-navy-900"}`}
                        >
                          <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg transition ${on ? "bg-gold-400 text-navy-950" : "ring-2 ring-navy-900/20"}`}>
                            {on && <Check className="h-4 w-4" />}
                          </span>
                          {t(it)}
                        </button>
                      </li>
                    );
                  })}
                </ul>
                <p className="mt-6 text-xs text-navy-900/45">
                  {t({
                    en: "General guidance only. Always follow the specific instructions your doctor gives you.",
                    mr: "ही केवळ सर्वसाधारण माहिती आहे. नेहमी डॉक्टरांनी दिलेल्या विशिष्ट सूचनांचे पालन करा.",
                  })}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>
      <section className="px-4 pb-8 sm:px-6">
        <Reveal className="mx-auto max-w-6xl rounded-[2rem] bg-red-950 p-8 text-white sm:p-10">
          <div className="flex items-center gap-3">
            <Siren className="h-8 w-8 text-red-300" />
            <h2 className="font-display text-2xl font-bold">{t({ en: "Seek care urgently if you notice", mr: "हे जाणवल्यास तातडीने उपचार घ्या" })}</h2>
          </div>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {patientGuide.urgent.map((u, i) => (
              <li key={i} className="flex gap-3 rounded-2xl bg-white/10 p-4">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-red-300" />
                {t(u)}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>
    </>
  );
}

/* ------------------------------ Contact ------------------------------ */
export function ContactContent() {
  const { t } = useLang();
  const [dept, setDept] = useState<"eye" | "dental">("eye");
  const [form, setForm] = useState({ name: "", phone: "", date: "", message: "" });
  const c = clinics[dept];

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      `Hello, I would like to request an appointment at ${dept === "eye" ? "Tejal Netralaya (Eye Clinic)" : "Kendre's Dental Clinic"}.`,
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      form.date ? `Preferred date: ${form.date}` : "",
      form.message ? `Concern: ${form.message}` : "",
    ].filter(Boolean);
    window.open(waHref(c.whatsapp, lines.join("\n")), "_blank", "noopener,noreferrer");
  };

  const input =
    "w-full rounded-2xl border-0 bg-cream px-4 py-3.5 text-navy-900 ring-1 ring-navy-900/10 placeholder:text-navy-900/35 focus:outline-none focus:ring-2 focus:ring-gold-400";

  return (
    <section className="px-4 py-24 sm:px-6">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-5">
          {(["eye", "dental"] as const).map((d) => {
            const cl = clinics[d];
            return (
              <Reveal key={d}>
                <div className={`relative overflow-hidden rounded-[2rem] p-8 ${d === "eye" ? "bg-navy-900 text-white" : "bg-white ring-1 ring-navy-900/5"}`}>
                  <div className="flex items-center gap-3">
                    <span className={`grid h-12 w-12 place-items-center rounded-2xl ${d === "eye" ? "bg-white/10 text-gold-300" : "bg-gold-50 text-gold-600"}`}>
                      {d === "eye" ? <Eye className="h-6 w-6" /> : <Smile className="h-6 w-6" />}
                    </span>
                    <div>
                      <h2 className="font-display text-xl font-bold">{t(cl.name)}</h2>
                      <p className={`text-sm ${d === "eye" ? "text-white/60" : "text-navy-900/60"}`}>
                        {t(cl.doctor)} · {t(cl.role)}
                      </p>
                    </div>
                  </div>
                  <div className="mt-6 grid gap-2">
                    {[cl.landline, cl.mobile].filter(Boolean).map((n) => (
                      <a
                        key={n}
                        href={telHref(n)}
                        className={`flex items-center gap-3 rounded-2xl px-4 py-3 font-semibold transition ${d === "eye" ? "bg-white/5 hover:bg-white/10" : "bg-cream hover:bg-gold-50"}`}
                      >
                        <Phone className="h-4 w-4 text-gold-400" /> {n}
                      </a>
                    ))}
                    <a
                      href={waHref(cl.whatsapp)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 rounded-2xl bg-[#25D366] px-4 py-3 font-semibold text-white"
                    >
                      <MessageCircle className="h-4 w-4" /> WhatsApp
                    </a>
                  </div>
                </div>
              </Reveal>
            );
          })}
          <Reveal>
            <div className="rounded-[2rem] bg-gold-50 p-8 ring-1 ring-gold-200">
              <p className="flex gap-3 font-semibold text-navy-900">
                <MapPin className="h-5 w-5 shrink-0 text-gold-600" /> {t(site.address.full)}
              </p>
              <p className="mt-3 flex gap-3 text-sm text-navy-900/65">
                <Clock className="h-5 w-5 shrink-0 text-gold-600" />
                {t({ en: "Please call to confirm consultation timings before visiting.", mr: "भेटीपूर्वी कृपया फोन करून वेळेची खात्री करा." })}
              </p>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Reveal>
            <form onSubmit={submit} className="rounded-[2rem] bg-white p-8 shadow-[0_30px_80px_-40px_rgba(10,26,63,0.45)] ring-1 ring-navy-900/5 sm:p-10">
              <h2 className="font-display text-3xl font-bold text-navy-900">{t({ en: "Request an appointment", mr: "अपॉइंटमेंटची विनंती" })}</h2>
              <p className="mt-2 text-sm text-navy-900/60">
                {t({
                  en: "Your request opens in WhatsApp so you can send it directly to the clinic. Nothing is stored on this website.",
                  mr: "तुमची विनंती व्हॉट्सअॅपमध्ये उघडेल व थेट दवाखान्याला पाठवता येईल. या वेबसाइटवर कोणतीही माहिती साठवली जात नाही.",
                })}
              </p>
              <div className="mt-6 grid grid-cols-2 gap-2 rounded-2xl bg-cream p-1.5">
                {(["eye", "dental"] as const).map((d) => (
                  <button
                    type="button"
                    key={d}
                    onClick={() => setDept(d)}
                    className={`relative flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold ${dept === d ? "text-white" : "text-navy-900/70"}`}
                  >
                    {dept === d && <motion.span layoutId="dept-pick" className="absolute inset-0 rounded-xl bg-navy-900" />}
                    <span className="relative flex items-center gap-2">
                      {d === "eye" ? <Eye className="h-4 w-4" /> : <Smile className="h-4 w-4" />}
                      {d === "eye" ? t({ en: "Eye clinic", mr: "नेत्रालय" }) : t({ en: "Dental clinic", mr: "दंत चिकित्सालय" })}
                    </span>
                  </button>
                ))}
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-sm font-medium text-navy-900">{t({ en: "Full name", mr: "पूर्ण नाव" })}</span>
                  <input required className={input} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} autoComplete="name" />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-sm font-medium text-navy-900">{t({ en: "Mobile number", mr: "मोबाइल नंबर" })}</span>
                  <input
                    required
                    type="tel"
                    pattern="[0-9+ ]{10,14}"
                    className={input}
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    autoComplete="tel"
                  />
                </label>
                <label className="block sm:col-span-2">
                  <span className="mb-1.5 block text-sm font-medium text-navy-900">{t({ en: "Preferred date", mr: "पसंतीची तारीख" })}</span>
                  <input type="date" className={input} value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
                </label>
                <label className="block sm:col-span-2">
                  <span className="mb-1.5 block text-sm font-medium text-navy-900">{t({ en: "Briefly describe your concern", mr: "तुमची तक्रार थोडक्यात लिहा" })}</span>
                  <textarea rows={4} className={input} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
                </label>
              </div>
              <button
                type="submit"
                className="group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold-300 to-gold-500 px-6 py-4 font-semibold text-navy-950 shadow-lg transition hover:shadow-xl"
              >
                <Send className="h-4 w-4 transition group-hover:translate-x-1" />
                {t({ en: "Send via WhatsApp", mr: "व्हॉट्सअॅपद्वारे पाठवा" })}
              </button>
              <p className="mt-4 text-center text-xs text-navy-900/45">
                {t({
                  en: "Appointment requests are confirmed by the clinic. For emergencies, please call directly.",
                  mr: "अपॉइंटमेंटची खात्री दवाखान्याकडून केली जाईल. आपत्कालीन स्थितीत कृपया थेट फोन करा.",
                })}
              </p>
            </form>
          </Reveal>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-7xl overflow-hidden rounded-[2rem] ring-1 ring-navy-900/10">
        <iframe
          title="Map to Kendre's Eye & Dental Clinic"
          src={site.mapsEmbed}
          className="h-[420px] w-full"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}

/* ------------------------------ Legal ------------------------------ */
export function LegalContent({ sections }: { sections: { h: L; p: L }[] }) {
  const { t } = useLang();
  return (
    <section className="px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-3xl space-y-6">
        {sections.map((s, i) => (
          <Reveal key={i}>
            <div className="rounded-3xl bg-white p-8 ring-1 ring-navy-900/5">
              <h2 className="font-display text-xl font-bold text-navy-900">
                <span className="mr-2 text-gold-500">{String(i + 1).padStart(2, "0")}</span>
                {t(s.h)}
              </h2>
              <p className="mt-3 leading-relaxed text-navy-900/70">{t(s.p)}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------- Helping Hands ---------------------------- */
/**
 * EDIT THE NAMES HERE.
 * One line per person: name and role, each in English (en) and Marathi (mr).
 * To add a person, copy a line. To remove a person, delete the line.
 */
const people: { name: L; role: L }[] = [
  { name: { en: "Dr. Anteshwari Bokade", mr: "डॉ. अंतेश्वरी बोकडे" }, role: { en: "BDS, Dental Surgeon", mr: "बीडीएस, दंत चिकित्सक" } },
  { name: { en: "Ganesh Waghmode", mr: "गणेश वाघमोडे" }, role: { en: "Receptionist, Dental Clinic", mr: "रिसेप्शनिस्ट, दंत चिकित्सालय" } },
  { name: { en: "Priyanka Waghmare", mr: "प्रियंका वाघमारे" }, role: { en: "Receptionist, Eye Clinic", mr: "रिसेप्शनिस्ट, नेत्रालय" } },
  { name: { en: "Gaurav Dhaygude", mr: "गौरव धायगुडे" }, role: { en: "Optical Shop In-charge", mr: "ऑप्टिकल शॉप इन-चार्ज" } },
];

const initials = (name: string) =>
  name
    .replace(/^Dr\.?\s+/i, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");

export function HelpingHands() {
  const { t } = useLang();
  return (
    <section id="helping-hands" className="relative scroll-mt-20 overflow-hidden bg-navy-950 px-4 py-24 text-white sm:px-6">
      <div aria-hidden className="absolute inset-0 bg-grid" />
      <div aria-hidden className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-gold-400/20 blur-3xl" />
      <div className="relative mx-auto max-w-4xl">
        <SectionHeading
          dark
          eyebrow={{ en: "Our team", mr: "आमची टीम" }}
          title={{ en: "Our Helping Hands", mr: "आमचे मदतीचे हात" }}
          subtitle={{
            en: "The people who work alongside our doctors to look after you at every visit.",
            mr: "आमच्या डॉक्टरांसोबत काम करत प्रत्येक भेटीत तुमची काळजी घेणारी माणसे.",
          }}
        />
        <ul className="flex flex-wrap justify-center gap-4">
          {people.map((person, i) => (
            <li key={i} className="w-full sm:w-[calc(50%-0.5rem)]">
              <Reveal delay={(i % 2) * 0.08} className="h-full">
                <div className="flex h-full items-center gap-4 rounded-3xl bg-white/5 p-5 ring-1 ring-white/10 transition hover:-translate-y-1 hover:ring-gold-400/60">
                  <span aria-hidden className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-gradient-to-br from-gold-300 to-gold-500 font-display text-lg font-bold text-navy-950">
                    {initials(person.name.en)}
                  </span>
                  <div className="min-w-0">
                    <h3 className="break-words font-display text-lg font-bold">{t(person.name)}</h3>
                    <p className="mt-0.5 text-sm text-white/70">{t(person.role)}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
