"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import type { Service } from "@/content/eye";
import type { L } from "@/lib/site";
import { useLang } from "@/lib/i18n";

type Filter = { id: string; label: L; color: string };

export default function ServiceExplorer<S extends Service & { category?: string }>({
  services,
  filters,
  theme = "eye",
}: {
  services: S[];
  filters?: Filter[];
  theme?: "eye" | "dental";
}) {
  const { t } = useLang();
  const [filter, setFilter] = useState<string>("all");
  const list = useMemo(() => (filter === "all" ? services : services.filter((s) => s.category === filter)), [filter, services]);
  const [activeId, setActiveId] = useState(services[0].id);
  const active = services.find((s) => s.id === activeId) ?? services[0];
  const activeIndex = services.findIndex((s) => s.id === active.id);

  // Deep-link support: /eye-care#cataract selects that service.
  useEffect(() => {
    const pick = () => {
      const id = window.location.hash.replace("#", "");
      if (services.some((s) => s.id === id)) {
        setFilter("all");
        setActiveId(id);
      }
    };
    pick();
    window.addEventListener("hashchange", pick);
    return () => window.removeEventListener("hashchange", pick);
  }, [services]);

  const accent = theme === "eye" ? "from-iris to-navy-700" : "from-gold-400 to-gold-600";
  const catColor = filters?.find((f) => f.id === active.category)?.color;

  return (
    <div className="relative">
      {services.map((s) => (
        <span key={s.id} id={s.id} className="absolute -top-28" aria-hidden />
      ))}

      {filters && (
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {[{ id: "all", label: { en: "All", mr: "सर्व" }, color: "#0a1a3f" }, ...filters].map((f) => (
            <button
              key={f.id}
              onClick={() => {
                setFilter(f.id);
                const first = f.id === "all" ? services[0] : services.find((s) => s.category === f.id);
                if (first) setActiveId(first.id);
              }}
              className={`relative rounded-full px-4 py-2 text-sm font-semibold transition ${
                filter === f.id ? "text-white" : "bg-white text-navy-900/70 ring-1 ring-navy-900/10 hover:text-navy-900"
              }`}
            >
              {filter === f.id && (
                <motion.span layoutId={`filter-${theme}`} className="absolute inset-0 -z-0 rounded-full" style={{ background: f.color }} />
              )}
              <span className="relative">{t(f.label)}</span>
            </button>
          ))}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-12">
        {/* selector */}
        <div className="lg:col-span-5">
          <ul className="flex snap-x gap-3 overflow-x-auto pb-3 lg:max-h-[640px] lg:flex-col lg:overflow-y-auto lg:overflow-x-visible lg:pb-0 lg:pr-2">
            {list.map((s) => {
              const i = services.findIndex((x) => x.id === s.id);
              const isActive = s.id === active.id;
              return (
                <li key={s.id} className="snap-start">
                  <button
                    type="button"
                    onClick={() => setActiveId(s.id)}
                    className={`group relative flex w-64 items-center gap-4 overflow-hidden rounded-2xl p-4 text-left transition lg:w-full ${
                      isActive ? "bg-navy-900 text-white shadow-xl" : "bg-white text-navy-900 ring-1 ring-navy-900/8 hover:ring-gold-400/60"
                    }`}
                  >
                    <span
                      className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl transition ${
                        isActive ? `bg-gradient-to-br ${accent} text-white` : "bg-gold-50 text-gold-600"
                      }`}
                    >
                      <s.icon className="h-5 w-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-semibold">{t(s.title)}</span>
                      <span className={`block truncate text-xs ${isActive ? "text-white/60" : "text-navy-900/55"}`}>{t(s.short)}</span>
                    </span>
                    <span className={`font-display text-sm ${isActive ? "text-gold-300" : "text-navy-900/25"}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {isActive && (
                      <motion.span layoutId={`bar-${theme}`} className="absolute inset-y-3 left-0 w-1 rounded-r-full bg-gold-400" />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* detail */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.article
              key={active.id}
              initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
              transition={{ duration: 0.35 }}
              className="relative h-full overflow-hidden rounded-[2rem] bg-white p-8 shadow-[0_30px_80px_-40px_rgba(10,26,63,0.45)] ring-1 ring-navy-900/5 sm:p-10"
            >
              <div aria-hidden className="absolute -right-10 -top-10 text-navy-900/[0.04]">
                <active.icon className="h-64 w-64" strokeWidth={1} />
              </div>
              <div className="relative">
                <div className="flex items-center gap-3">
                  <span className={`grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${accent} text-white shadow-lg`}>
                    <active.icon className="h-7 w-7" />
                  </span>
                  <span className="font-display text-5xl font-bold text-navy-900/10">{String(activeIndex + 1).padStart(2, "0")}</span>
                  {catColor && (
                    <span className="ml-auto rounded-full px-3 py-1 text-xs font-semibold text-white" style={{ background: catColor }}>
                      {t(filters!.find((f) => f.id === active.category)!.label)}
                    </span>
                  )}
                </div>
                <h3 className="mt-6 font-display text-2xl font-bold text-navy-900 sm:text-3xl">{t(active.title)}</h3>
                <p className="mt-4 leading-relaxed text-navy-900/70">{t(active.about)}</p>

                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  <div className="rounded-2xl bg-cream p-5">
                    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">
                      {t({ en: "You may notice", mr: "तुम्हाला जाणवू शकते" })}
                    </p>
                    <ul className="space-y-2.5">
                      {active.notice.map((n, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.1 + i * 0.07 }}
                          className="flex gap-2.5 text-sm text-navy-900/80"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
                          {t(n)}
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-2xl bg-navy-900 p-5 text-white">
                    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
                      {t({ en: "What to expect", mr: "काय अपेक्षित आहे" })}
                    </p>
                    <ol className="relative space-y-3 border-l border-white/15 pl-5">
                      {active.expect.map((e, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.15 + i * 0.08 }}
                          className="relative text-sm text-white/85"
                        >
                          <span className="absolute -left-[29px] top-0 grid h-4 w-4 place-items-center rounded-full bg-gold-400 text-[9px] font-bold text-navy-950">
                            {i + 1}
                          </span>
                          {t(e)}
                        </motion.li>
                      ))}
                    </ol>
                  </div>
                </div>
                <p className="mt-6 text-xs text-navy-900/45">
                  {t({
                    en: "General information only. The doctor will advise what is suitable after examining you.",
                    mr: "ही केवळ सर्वसाधारण माहिती आहे. तपासणीनंतर योग्य उपचार डॉक्टर सुचवतील.",
                  })}
                </p>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
