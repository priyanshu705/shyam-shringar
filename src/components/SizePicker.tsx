"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Ruler, X } from "lucide-react";

/** Approximate idol height (inches) a size label represents.
 * Devastram's own labels give 1 no = 5", 2 no = 6", 4 no = 8", i.e. N no ≈ N + 4 inches. */
export function sizeInches(label: string): [number, number] | null {
  const no = label.match(/(\d+)\s*(?:-\s*(\d+))?\s*no/i);
  if (no) {
    const a = Number(no[1]) + 4;
    const b = no[2] ? Number(no[2]) + 4 : a;
    return [a, b];
  }
  const inch = label.match(/(\d+)\s*(?:-\s*(\d+))?\s*inch/i);
  if (inch) return [Number(inch[1]), inch[2] ? Number(inch[2]) : Number(inch[1])];
  return null;
}

export function prettySize(s: string) {
  return s.replace(/Idol Height\s*/i, "").replace(/inches?/i, "″").replace(/\s+″/, "″").trim();
}

export function bestSize(sizes: string[], h: number) {
  let best: string | null = null;
  let d = Infinity;
  for (const s of sizes) {
    const r = sizeInches(s);
    if (!r) continue;
    const dist = h < r[0] ? r[0] - h : h > r[1] ? h - r[1] : 0;
    if (dist < d) {
      d = dist;
      best = s;
    }
  }
  return best;
}

export function SizePicker({
  sizes,
  available,
  value,
  onChange,
}: {
  sizes: string[];
  available: string[];
  value: string;
  onChange: (s: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [h, setH] = useState(6);
  if (!sizes.length) return null;
  const rec = bestSize(available, h);
  const canFind = sizes.some((s) => sizeInches(s));

  return (
    <div>
      <div className="flex items-center justify-between">
        <p className="font-royal text-[11px] tracking-[0.3em] text-peacock-700 uppercase">Select size</p>
        {canFind && (
          <button
            onClick={() => setOpen(true)}
            className="flex items-center gap-1.5 text-xs font-semibold text-gold-600 underline-offset-4 hover:underline"
          >
            <Ruler className="h-3.5 w-3.5" /> Find Thakurji&apos;s size
          </button>
        )}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {sizes.map((s) => {
          const ok = available.includes(s);
          const active = s === value;
          return (
            <button
              key={s}
              disabled={!ok}
              onClick={() => onChange(s)}
              className={`min-w-14 rounded-full border px-4 py-2 text-sm transition ${
                active
                  ? "border-peacock-800 bg-peacock-800 text-gold-300 shadow-lg"
                  : ok
                    ? "border-gold-500/50 bg-cream-50 text-peacock-900 hover:border-peacock-700"
                    : "cursor-not-allowed border-ink/10 text-ink/30 line-through"
              }`}
            >
              {prettySize(s)}
            </button>
          );
        })}
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[80] grid place-items-center bg-peacock-950/60 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ y: 30, scale: 0.96 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 30, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-3xl bg-cream-50 p-8 shadow-2xl ring-1 ring-gold-500/40"
            >
              <button onClick={() => setOpen(false)} className="absolute right-4 top-4 text-ink/50" aria-label="Close">
                <X />
              </button>
              <p className="font-hindi text-gold-600">माप सहायक</p>
              <h3 className="font-display text-3xl text-peacock-900">Find the perfect fit</h3>
              <p className="mt-2 text-sm text-ink/70">
                Measure your Thakurji from the base to the top of the head and slide to that height.
              </p>
              <div className="mt-6 flex items-end justify-center gap-6">
                <div className="relative flex h-40 w-16 items-end justify-center">
                  <div className="absolute bottom-0 w-px bg-gold-500/40" style={{ height: "100%" }} />
                  <motion.div
                    className="w-12 rounded-t-full bg-gradient-to-t from-peacock-700 to-peacock-500"
                    animate={{ height: `${(h / 16) * 100}%` }}
                  />
                </div>
                <div>
                  <p className="font-display text-6xl text-peacock-900">{h}″</p>
                  <p className="text-xs text-ink/60">idol height</p>
                </div>
              </div>
              <input
                type="range"
                min={2}
                max={16}
                value={h}
                onChange={(e) => setH(Number(e.target.value))}
                className="mt-6 w-full accent-[#c9a24a]"
                aria-label="Idol height in inches"
              />
              <div className="mt-5 rounded-2xl bg-peacock-900 p-4 text-center text-cream-50">
                {rec ? (
                  <>
                    <p className="text-xs tracking-widest text-gold-300/80 uppercase">Recommended size</p>
                    <p className="font-display text-3xl text-gold-300">{prettySize(rec)}</p>
                    <button
                      onClick={() => {
                        onChange(rec);
                        setOpen(false);
                      }}
                      className="btn-gold mt-3 rounded-full px-6 py-2 text-sm font-semibold"
                    >
                      Select this size
                    </button>
                  </>
                ) : (
                  <p className="text-sm">No matching size in stock for this height.</p>
                )}
              </div>
              <p className="mt-4 text-[11px] leading-relaxed text-ink/50">
                Guide based on Devastram&apos;s size labels (1 no ≈ 5″, 2 no ≈ 6″, 4 no ≈ 8″). Please confirm with the store
                for exact measurements.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
