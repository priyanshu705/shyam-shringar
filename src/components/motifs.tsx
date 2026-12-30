import type { SVGProps } from "react";

/** Peacock feather (mor pankh), Krishna's crown ornament. */
export function PeacockFeather(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 120 320" fill="none" {...props}>
      <defs>
        <radialGradient id="pf-eye" cx="50%" cy="45%" r="55%">
          <stop offset="0" stopColor="#0b1f5c" />
          <stop offset=".35" stopColor="#1f4fa8" />
          <stop offset=".55" stopColor="#1f7d87" />
          <stop offset=".78" stopColor="#c9a24a" />
          <stop offset="1" stopColor="#2f7a3a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="pf-vane" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2f8f6a" stopOpacity=".9" />
          <stop offset="1" stopColor="#c9a24a" stopOpacity=".15" />
        </linearGradient>
      </defs>
      <path d="M60 318 C60 230 58 150 60 40" stroke="#c9a24a" strokeWidth="2" />
      {Array.from({ length: 26 }).map((_, i) => {
        const y = 300 - i * 10;
        const w = 12 + Math.sin((i / 26) * Math.PI) * 40;
        return (
          <g key={i} stroke="url(#pf-vane)" strokeWidth="1.1">
            <path d={`M60 ${y} q -${w * 0.6} -6 -${w} -${14 + i * 0.4}`} />
            <path d={`M60 ${y} q ${w * 0.6} -6 ${w} -${14 + i * 0.4}`} />
          </g>
        );
      })}
      <ellipse cx="60" cy="70" rx="44" ry="58" fill="url(#pf-eye)" opacity=".95" />
      <ellipse cx="60" cy="68" rx="20" ry="28" fill="#1f7d87" opacity=".9" />
      <ellipse cx="60" cy="66" rx="11" ry="16" fill="#0b1f5c" />
      <ellipse cx="57" cy="62" rx="3" ry="5" fill="#f1dfa8" opacity=".7" />
    </svg>
  );
}

/** Bansuri with tassel. */
export function Flute(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 400 60" fill="none" {...props}>
      <defs>
        <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f1dfa8" />
          <stop offset=".5" stopColor="#c9a24a" />
          <stop offset="1" stopColor="#8a6a26" />
        </linearGradient>
      </defs>
      <rect x="10" y="22" width="360" height="14" rx="7" fill="url(#fl)" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <circle key={i} cx={150 + i * 30} cy="29" r="3.2" fill="#4a3510" />
      ))}
      <circle cx="40" cy="29" r="3.2" fill="#4a3510" />
      {[60, 110, 330].map((x) => (
        <rect key={x} x={x} y="21" width="6" height="16" fill="#a2283b" opacity=".85" />
      ))}
      <path d="M370 29 c 14 4 18 16 14 28" stroke="#a2283b" strokeWidth="2.5" />
      <path d="M372 31 c 10 6 8 18 2 26" stroke="#c9a24a" strokeWidth="2" />
    </svg>
  );
}

/** Ornamental divider with a lotus centre. */
export function Divider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`}>
      <span className="h-px w-16 bg-gradient-to-r from-transparent to-gold-500 sm:w-28" />
      <svg viewBox="0 0 40 24" className="h-5 w-8 text-gold-500" fill="currentColor">
        <path d="M20 2c3 5 3 11 0 18-3-7-3-13 0-18z" />
        <path d="M20 20c-4-4-10-6-16-5 3 4 9 6 16 5z" opacity=".8" />
        <path d="M20 20c4-4 10-6 16-5-3 4-9 6-16 5z" opacity=".8" />
        <path d="M20 20c-2-5-6-9-11-11 0 5 4 9 11 11z" opacity=".6" />
        <path d="M20 20c2-5 6-9 11-11 0 5-4 9-11 11z" opacity=".6" />
      </svg>
      <span className="h-px w-16 bg-gradient-to-l from-transparent to-gold-500 sm:w-28" />
    </div>
  );
}

export function Mandala(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 200 200" fill="none" stroke="currentColor" {...props}>
      {Array.from({ length: 16 }).map((_, i) => (
        <g key={i} transform={`rotate(${i * 22.5} 100 100)`}>
          <path d="M100 100 C 92 70 92 40 100 8 C 108 40 108 70 100 100z" strokeWidth=".6" />
          <circle cx="100" cy="22" r="3" strokeWidth=".5" />
        </g>
      ))}
      <circle cx="100" cy="100" r="30" strokeWidth=".6" />
      <circle cx="100" cy="100" r="58" strokeWidth=".4" strokeDasharray="2 4" />
      <circle cx="100" cy="100" r="94" strokeWidth=".4" />
    </svg>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  hindi,
  light = false,
  className = "",
}: {
  eyebrow?: string;
  title: string;
  hindi?: string;
  light?: boolean;
  className?: string;
}) {
  return (
    <div className={`text-center ${className}`}>
      {hindi && <p className={`font-hindi text-lg ${light ? "text-gold-400" : "text-gold-600"}`}>{hindi}</p>}
      {eyebrow && (
        <p className={`mt-1 font-royal text-[11px] tracking-[0.35em] uppercase ${light ? "text-gold-300/80" : "text-peacock-600"}`}>
          {eyebrow}
        </p>
      )}
      <h2 className={`mt-3 font-display text-4xl leading-tight sm:text-5xl ${light ? "text-cream-50" : "text-peacock-900"}`}>
        {title}
      </h2>
      <Divider className="mt-5" />
    </div>
  );
}
