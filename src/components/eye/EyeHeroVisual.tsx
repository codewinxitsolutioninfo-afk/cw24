"use client";

import Image from "next/image";
import { clinics, telHref } from "@/lib/site";
import { Phone } from "lucide-react";

// Mobile number shown on this card only; the rest of the site uses clinics.eye.mobile from src/lib/site.ts
const cardMobile = "9404597240";

export function EyeHeroVisual() {
  return (
    <div className="relative rounded-[2rem] glass p-8">
      {/* file on disk: public/images/I.png (capital I) */}
      <Image
        src="/images/I.png"
        alt=""
        width={1200}
        height={800}
        sizes="(min-width: 1024px) 440px, 100vw"
        loading="eager"
        className="h-auto max-h-80 w-full rounded-3xl object-contain"
      />
      <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
        <a href={telHref(clinics.eye.landline)} className="flex items-center justify-center gap-2 rounded-full bg-gold-400 px-4 py-2.5 font-semibold text-navy-950">
          <Phone className="h-4 w-4" /> {clinics.eye.landline}
        </a>
        <a href={telHref(cardMobile)} className="flex items-center justify-center gap-2 rounded-full bg-white/10 px-4 py-2.5 font-semibold ring-1 ring-white/20">
          <Phone className="h-4 w-4 text-gold-300" /> {cardMobile}
        </a>
      </div>
    </div>
  );
}
