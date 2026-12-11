"use client";

import { TrackingIris } from "@/components/ui/Illustrations";
import { clinics, telHref } from "@/lib/site";
import { useLang } from "@/lib/i18n";
import { Phone } from "lucide-react";

export function EyeHeroVisual() {
  const { t } = useLang();
  return (
    <div className="relative rounded-[2rem] glass p-8">
      <p className="mb-2 text-center text-xs uppercase tracking-[0.2em] text-gold-300">
        {t({ en: "Move your cursor – it's watching", mr: "कर्सर हलवा – डोळा तुमच्याकडे पाहतो" })}
      </p>
      <TrackingIris size={320} className="mx-auto w-full max-w-[320px]" />
      <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
        <a href={telHref(clinics.eye.landline)} className="flex items-center justify-center gap-2 rounded-full bg-gold-400 px-4 py-2.5 font-semibold text-navy-950">
          <Phone className="h-4 w-4" /> {clinics.eye.landline}
        </a>
        <a href={telHref(clinics.eye.mobile)} className="flex items-center justify-center gap-2 rounded-full bg-white/10 px-4 py-2.5 font-semibold ring-1 ring-white/20">
          <Phone className="h-4 w-4 text-gold-300" /> {clinics.eye.mobile}
        </a>
      </div>
    </div>
  );
}
