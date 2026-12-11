"use client";

import { motion } from "framer-motion";
import { Languages } from "lucide-react";
import { useLang } from "@/lib/i18n";

export default function LanguageToggle({ dark = false }: { dark?: boolean }) {
  const { lang, setLang } = useLang();
  const opts = [
    { id: "en" as const, label: "EN" },
    { id: "mr" as const, label: "मराठी" },
  ];
  return (
    <div
      role="group"
      aria-label="Choose language / भाषा निवडा"
      className={`relative flex items-center gap-0.5 rounded-full p-1 text-xs font-semibold ${
        dark ? "bg-white/10 ring-1 ring-white/20" : "bg-navy-900/5 ring-1 ring-navy-900/10"
      }`}
    >
      <Languages className={`ml-1.5 mr-0.5 h-3.5 w-3.5 ${dark ? "text-gold-300" : "text-gold-600"}`} aria-hidden />
      {opts.map((o) => {
        const active = lang === o.id;
        return (
          <button
            key={o.id}
            type="button"
            onClick={() => setLang(o.id)}
            aria-pressed={active}
            className={`relative z-10 rounded-full px-2.5 py-1 transition-colors ${
              active ? "text-navy-950" : dark ? "text-white/80 hover:text-white" : "text-navy-900/70 hover:text-navy-900"
            }`}
          >
            {active && (
              <motion.span
                layoutId={`lang-pill-${dark ? "d" : "l"}`}
                className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-gold-300 to-gold-500 shadow"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
