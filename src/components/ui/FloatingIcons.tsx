/**
 * Cartoon teeth / smiling glasses that drift behind a section's text.
 * The parent section must be `relative`, and its content must be `relative` too so it stays in front.
 */

type Kind = "tooth" | "eye";
type Pose = "wave" | "tool" | "cheer";

const INK = "#0a1a3f";

const css = `
@keyframes fi-drift { 0%,100% { transform: translate(0,0) rotate(-5deg) } 30% { transform: translate(12px,-20px) rotate(4deg) } 65% { transform: translate(-10px,-9px) rotate(7deg) } }
@keyframes fi-wave { 0%,100% { transform: rotate(0) } 50% { transform: rotate(-22deg) } }
@keyframes fi-blink { 0%,93%,100% { transform: scaleY(1) } 96.5% { transform: scaleY(0.08) } }
@keyframes fi-look { 0%,20%,100% { transform: translate(0,0) } 30%,50% { transform: translate(-6px,1px) } 60%,85% { transform: translate(6px,-2px) } }
.fi-drift { animation: fi-drift 9s ease-in-out infinite }
.fi-wave { animation: fi-wave 1.6s ease-in-out infinite }
.fi-blink { animation: fi-blink 5s linear infinite; transform-box: fill-box; transform-origin: center }
.fi-look { animation: fi-look 7s ease-in-out infinite }
`;

/** White gloves on the ends of the arms */
function Hand({ x, y }: { x: number; y: number }) {
  return <circle cx={x} cy={y} r="6" fill="#fff" stroke={INK} strokeWidth="3" />;
}

function Tooth({ pose }: { pose: Pose }) {
  return (
    <svg viewBox="-8 -4 146 150" className="h-auto w-full overflow-visible">
      <g fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        {/* left arm: on the hip, or up in the air when cheering */}
        <path d={pose === "cheer" ? "M22 62 Q8 54 4 36" : "M24 68 Q4 76 10 90 Q16 96 27 90"} stroke="currentColor" />
        {pose === "cheer" && <Hand x={4} y={32} />}
        {/* right arm */}
        <g className="fi-wave" style={{ transformOrigin: "98px 64px" }}>
          {pose === "tool" && (
            <g strokeWidth="3">
              <rect x="112" y="4" width="8" height="66" rx="4" fill="#1d6fe0" />
              <path d="M112 8 H103 V28 H112Z" fill="#fff" />
              <path d="M103 14 H112 M103 21 H112" strokeWidth="2" />
            </g>
          )}
          <path d="M97 64 Q110 60 115 44" stroke="currentColor" />
          <Hand x={116} y={40} />
        </g>
        {/* body */}
        <path
          d="M60 24 C48 12 20 13 19 43 C18 62 28 72 30 88 C32 106 35 122 44 122 C53 122 50 98 60 98 C70 98 67 122 76 122 C85 122 88 106 90 88 C92 72 102 62 101 43 C100 13 72 12 60 24Z"
          fill="#fff"
        />
      </g>
      <path d="M91 28 C99 44 91 60 86 72 C83 90 82 104 77 117 C84 114 86 102 87 87 C89 71 98 61 98 43 C98 35 95 31 91 28Z" fill="#cfe1fb" />
      <path d="M30 42 C30 33 34 27 41 26" fill="none" stroke="#cfe1fb" strokeWidth="5" strokeLinecap="round" />
      {/* face */}
      <g className="fi-blink">
        <ellipse cx="46" cy="55" rx="5.5" ry="7.5" fill={INK} />
        <circle cx="48" cy="52" r="2.2" fill="#fff" />
        {pose === "cheer" ? (
          <path d="M67 56 Q74 48 81 56" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />
        ) : (
          <>
            <ellipse cx="74" cy="55" rx="5.5" ry="7.5" fill={INK} />
            <circle cx="76" cy="52" r="2.2" fill="#fff" />
          </>
        )}
      </g>
      <ellipse cx="36" cy="68" rx="6" ry="4" fill="#ffb3bd" />
      <ellipse cx="84" cy="68" rx="6" ry="4" fill="#ffb3bd" />
      <path d="M50 67 H70 Q69 82 60 82 Q51 82 50 67Z" fill="#c2374d" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d="M54 78 Q60 73 66 78 Q63 81 60 81 Q57 81 54 78Z" fill="#ff8f9d" />
    </svg>
  );
}

/** Iris with pupil and shine; moves and blinks through the fi-* classes */
function Iris({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g className="fi-look">
      <circle cx={x} cy={y} r={r} fill="#1d6fe0" stroke={INK} strokeWidth="2.5" />
      <circle cx={x} cy={y} r={r * 0.72} fill="#7cb4ff" />
      <circle cx={x} cy={y} r={r * 0.52} fill={INK} />
      <circle cx={x + r * 0.32} cy={y - r * 0.36} r={r * 0.27} fill="#fff" />
      <circle cx={x - r * 0.3} cy={y + r * 0.32} r={r * 0.12} fill="#fff" />
    </g>
  );
}

/** Smiling face wearing gold spectacles */
function Glasses({ pose }: { pose: Pose }) {
  return (
    <svg viewBox="0 0 150 120" className="h-auto w-full overflow-visible">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d={pose === "cheer" ? "M26 20 Q40 6 54 14 M96 14 Q110 6 124 20" : "M28 20 Q40 12 54 18 M96 18 Q110 12 122 20"} stroke="currentColor" strokeWidth="5" />
        <path d="M14 52 L3 44 M136 52 L147 44" stroke="#c9971c" strokeWidth="6" />
      </g>
      <g className="fi-blink">
        <circle cx="43" cy="56" r="27" fill="#fff" />
        <circle cx="107" cy="56" r="27" fill="#fff" />
        <Iris x={46} y={57} r={16} />
        <Iris x={104} y={57} r={16} />
      </g>
      <g fill="none" stroke={INK} strokeWidth="11"><circle cx="43" cy="56" r="29" /><circle cx="107" cy="56" r="29" /><path d="M70 50 Q75 45 80 50" /></g>
      <g fill="none" stroke="#e0b23a" strokeWidth="6"><circle cx="43" cy="56" r="29" /><circle cx="107" cy="56" r="29" /><path d="M69 51 Q75 45 81 51" /></g>
      <ellipse cx="38" cy="98" rx="8" ry="5" fill="#ffb3bd" />
      <ellipse cx="112" cy="98" rx="8" ry="5" fill="#ffb3bd" />
      <path d="M57 94 H93 Q90 114 75 114 Q60 114 57 94Z" fill="#c2374d" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M66 109 Q75 102 84 109 Q80 112.5 75 112.5 Q70 112.5 66 109Z" fill="#ff8f9d" />
    </svg>
  );
}

type Spot = { pose: Pose; className: string; tilt?: number; delay: number };

// All slightly blurred (blur-[...] below). Bright where there is empty space beside the text, faint where they pass behind it.
const layouts: Record<"hero" | "section", Spot[]> = {
  hero: [
    { pose: "wave", className: "left-[47%] top-[17%] w-14 opacity-60 max-lg:left-[74%] max-lg:top-24 max-lg:w-12", delay: 0 },
    { pose: "cheer", className: "left-[34%] top-[56%] w-20 opacity-20 max-lg:left-[58%] max-lg:top-[30%] max-lg:w-16", tilt: 10, delay: -3 },
    { pose: "tool", className: "bottom-4 left-[3%] w-12 opacity-55 max-lg:hidden", tilt: -10, delay: -5 },
    { pose: "wave", className: "bottom-6 left-[52%] w-10 opacity-55 max-lg:hidden", tilt: 12, delay: -7 },
  ],
  section: [
    { pose: "wave", className: "left-[5%] top-20 w-16 opacity-90 max-lg:left-3 max-lg:top-4 max-lg:w-10 max-lg:opacity-70", tilt: -8, delay: 0 },
    { pose: "tool", className: "right-[5%] top-24 w-16 opacity-90 max-lg:right-4 max-lg:top-5 max-lg:w-10 max-lg:opacity-70", tilt: 8, delay: -4 },
    { pose: "cheer", className: "left-[30%] top-24 w-20 opacity-20 max-lg:left-[36%] max-lg:top-36 max-lg:w-14", tilt: 6, delay: -2 },
    { pose: "wave", className: "right-[29%] top-36 w-14 opacity-20 max-lg:hidden", tilt: -10, delay: -6 },
  ],
};

/** `dark`: the section has a navy background, so arms and eyebrows are drawn in light blue. */
export function FloatingIcons({ kind, layout = "section", dark = false }: { kind: Kind; layout?: keyof typeof layouts; dark?: boolean }) {
  const Character = kind === "tooth" ? Tooth : Glasses;
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${dark ? "text-[#9cc2ff]" : "text-navy-900"}`}>
      <style href="floating-icons" precedence="default">
        {css}
      </style>
      {layouts[layout].map((s, i) => (
        <div key={i} className={`absolute blur-[1.2px] max-lg:blur-[0.8px] ${s.className}`} style={{ rotate: `${s.tilt ?? 0}deg` }}>
          <div className="fi-drift" style={{ animationDelay: `${s.delay}s` }}>
            <Character pose={s.pose} />
          </div>
        </div>
      ))}
    </div>
  );
}
