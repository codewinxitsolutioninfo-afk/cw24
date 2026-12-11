"use client";

import Image from "next/image";
import { motion } from "framer-motion";

type Props = { size?: number; glow?: boolean; rings?: boolean; className?: string; priority?: boolean };

/**
 * The clinic emblem brought to life:
 * - draws in with a soft blur/scale reveal
 * - a gold light sweep runs across the emblem, clipped to its exact shape
 * - optional rotating gold rings and a breathing halo
 */
export default function AnimatedLogo({ size = 56, glow = false, rings = false, className = "", priority = false }: Props) {
  const h = Math.round(size * (269 / 339));
  return (
    <div className={`relative inline-flex items-center justify-center ${className}`} style={{ width: size, height: h }}>
      {glow && (
        <motion.div
          aria-hidden
          className="absolute -inset-[30%] rounded-full bg-[radial-gradient(circle,rgba(235,199,92,0.45),rgba(29,111,224,0.18)_45%,transparent_70%)] blur-2xl"
          animate={{ scale: [1, 1.12, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />
      )}
      {rings && (
        <>
          <div aria-hidden className="absolute -inset-[22%] rounded-full border border-gold-400/40 animate-spin-slow">
            <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-gold-300 shadow-[0_0_18px_4px_rgba(235,199,92,0.7)]" />
          </div>
          <div aria-hidden className="absolute -inset-[38%] rounded-full border border-dashed border-white/15 animate-spin-reverse">
            <span className="absolute top-1/2 -right-1 h-2 w-2 rounded-full bg-iris shadow-[0_0_14px_4px_rgba(29,111,224,0.7)]" />
          </div>
          <div
            aria-hidden
            className="absolute -inset-[22%] rounded-full animate-spin-slower"
            style={{
              background: "conic-gradient(from 0deg, transparent 0 70%, rgba(235,199,92,0.55) 85%, transparent 100%)",
              mask: "radial-gradient(farthest-side, transparent calc(100% - 3px), #000 calc(100% - 2px))",
              WebkitMask: "radial-gradient(farthest-side, transparent calc(100% - 3px), #000 calc(100% - 2px))",
            }}
          />
        </>
      )}
      <motion.div
        className="relative h-full w-full"
        initial={{ opacity: 0, scale: 0.6, filter: "blur(12px)", rotate: -8 }}
        animate={{ opacity: 1, scale: 1, filter: "blur(0px)", rotate: 0 }}
        transition={{ duration: 1.1, ease: [0.2, 0.8, 0.2, 1] }}
      >
        <Image
          src="/images/logo-mark.png"
          alt="Kendre's Eye & Dental Clinic logo"
          fill
          sizes={`${size}px`}
          priority={priority}
          className="object-contain drop-shadow-[0_6px_18px_rgba(10,26,63,0.25)]"
        />
        {/* shape-clipped light sweep */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={{
            maskImage: "url(/images/logo-mark.png)",
            WebkitMaskImage: "url(/images/logo-mark.png)",
            maskSize: "contain",
            WebkitMaskSize: "contain",
            maskRepeat: "no-repeat",
            WebkitMaskRepeat: "no-repeat",
            maskPosition: "center",
            WebkitMaskPosition: "center",
          }}
        >
          <div className="absolute inset-y-0 -left-1/2 w-1/2 animate-shimmer bg-gradient-to-r from-transparent via-white/80 to-transparent" />
        </div>
      </motion.div>
    </div>
  );
}
