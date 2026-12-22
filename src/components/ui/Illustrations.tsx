"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

// Server and browser can differ in the last digits of sin/cos, which breaks hydration.
const round = (n: number) => Math.round(n * 100) / 100;

/** A living iris: fibres rotate slowly and the pupil follows the visitor's cursor. */
export function TrackingIris({ size = 260, className = "" }: { size?: number; className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const [look, setLook] = useState({ x: 0, y: 0 });
  const [blink, setBlink] = useState(false);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const d = Math.hypot(dx, dy) || 1;
      const m = Math.min(1, d / 400) * 22;
      setLook({ x: (dx / d) * m, y: (dy / d) * m });
    };
    window.addEventListener("pointermove", onMove);
    const id = window.setInterval(() => {
      setBlink(true);
      window.setTimeout(() => setBlink(false), 160);
    }, 4200);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.clearInterval(id);
    };
  }, []);

  const fibres = Array.from({ length: 72 }, (_, i) => i * 5);

  return (
    <svg ref={ref} viewBox="-150 -100 300 200" width={size} height={(size * 2) / 3} className={className} aria-hidden>
      <defs>
        <radialGradient id="iris-g" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#7cc4ff" />
          <stop offset="45%" stopColor="#1d6fe0" />
          <stop offset="85%" stopColor="#0f2557" />
          <stop offset="100%" stopColor="#050d24" />
        </radialGradient>
        <linearGradient id="lid-g" x1="0" x2="1">
          <stop offset="0%" stopColor="#a77913" />
          <stop offset="50%" stopColor="#fff1c1" />
          <stop offset="100%" stopColor="#a77913" />
        </linearGradient>
        <clipPath id="eye-clip">
          <path d="M-140 0 Q0 -110 140 0 Q0 110 -140 0Z" />
        </clipPath>
      </defs>
      <path d="M-140 0 Q0 -110 140 0 Q0 110 -140 0Z" fill="#ffffff" />
      <g clipPath="url(#eye-clip)">
        <g style={{ transform: `translate(${look.x}px, ${look.y}px)`, transition: "transform 0.25s ease-out" }}>
          <circle r="58" fill="url(#iris-g)" />
          <g className="animate-spin-slower" style={{ transformOrigin: "0 0" }}>
            {fibres.map((a) => (
              <line
                key={a}
                x1={round(Math.cos((a * Math.PI) / 180) * 18)}
                y1={round(Math.sin((a * Math.PI) / 180) * 18)}
                x2={round(Math.cos((a * Math.PI) / 180) * (48 + (a % 15 === 0 ? 8 : 0)))}
                y2={round(Math.sin((a * Math.PI) / 180) * (48 + (a % 15 === 0 ? 8 : 0)))}
                stroke="#bfe3ff"
                strokeOpacity={a % 10 === 0 ? 0.55 : 0.25}
                strokeWidth="1"
              />
            ))}
          </g>
          <circle r="58" fill="none" stroke="#050d24" strokeWidth="4" />
          <motion.circle r="20" fill="#050d24" animate={{ r: [19, 23, 19] }} transition={{ duration: 6, repeat: Infinity }} />
          <circle cx="12" cy="-14" r="7" fill="#fff" opacity="0.9" />
          <circle cx="-14" cy="12" r="3" fill="#fff" opacity="0.5" />
        </g>
        {/* eyelid for blinking */}
        <rect x="-150" y="-110" width="300" height="220" fill="#0a1a3f" style={{ transform: `scaleY(${blink ? 1 : 0})`, transformOrigin: "0 -100px", transition: "transform 0.12s" }} />
      </g>
      <path d="M-140 0 Q0 -110 140 0" fill="none" stroke="url(#lid-g)" strokeWidth="6" strokeLinecap="round" />
      <path d="M-140 0 Q0 110 140 0" fill="none" stroke="#0a1a3f" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

/** Stylised tooth outline that draws itself, with sparkles. */
export function SparkleTooth({ size = 220, className = "" }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 200 220" width={size} height={(size * 220) / 200} className={className} aria-hidden>
      <defs>
        <linearGradient id="tooth-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#f3e9d2" />
        </linearGradient>
      </defs>
      <motion.path
        d="M100 38 C78 18 30 16 28 66 C26 104 44 120 50 150 C56 180 60 204 74 204 C90 204 88 160 100 160 C112 160 110 204 126 204 C140 204 144 180 150 150 C156 120 174 104 172 66 C170 16 122 18 100 38Z"
        fill="url(#tooth-g)"
        stroke="#0a1a3f"
        strokeWidth="6"
        strokeLinejoin="round"
        initial={{ pathLength: 0, fillOpacity: 0 }}
        whileInView={{ pathLength: 1, fillOpacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2, ease: "easeInOut" }}
      />
      <motion.path
        d="M60 64 C66 48 82 44 92 52"
        fill="none"
        stroke="#c9971c"
        strokeWidth="6"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 1.6, duration: 0.8 }}
      />
      {[
        [168, 30, 1],
        [30, 170, 0.7],
        [178, 150, 0.8],
      ].map(([x, y, s], i) => (
        <motion.path
          key={i}
          d={`M${x} ${y - 12 * s} L${x + 3 * s} ${y - 3 * s} L${x + 12 * s} ${y} L${x + 3 * s} ${y + 3 * s} L${x} ${y + 12 * s} L${x - 3 * s} ${y + 3 * s} L${x - 12 * s} ${y} L${x - 3 * s} ${y - 3 * s}Z`}
          fill="#e0b23a"
          animate={{ scale: [0.6, 1.1, 0.6], opacity: [0.4, 1, 0.4] }}
          style={{ transformOrigin: `${x}px ${y}px` }}
          transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.6 }}
        />
      ))}
    </svg>
  );
}
