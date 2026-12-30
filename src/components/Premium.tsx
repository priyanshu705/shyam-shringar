"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { Search, X, ArrowRight } from "lucide-react";
import { categories, byCategory, getProduct, img, inr, products, shortTitle, type Product } from "@/lib/catalog";
import { PeacockFeather } from "./motifs";

/* Intro: a short devotional reveal, once per browser session. */
export function Preloader() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (sessionStorage.getItem("ss-intro")) return;
    sessionStorage.setItem("ss-intro", "1");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setShow(true);
    const t = setTimeout(() => setShow(false), 2100);
    return () => clearTimeout(t);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="paisley-bg fixed inset-0 z-[100] grid place-items-center bg-peacock-950"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="text-center">
            <motion.div initial={{ scale: 0.6, opacity: 0, rotate: -30 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}>
              <PeacockFeather className="mx-auto h-40 w-14" />
            </motion.div>
            <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="mt-6 font-hindi text-3xl text-gold-400">
              राधे राधे
            </motion.p>
            <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.7, duration: 1.1 }} className="mx-auto mt-4 h-px w-48 origin-left bg-gradient-to-r from-transparent via-gold-400 to-transparent" />
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }} className="mt-4 font-royal text-xs tracking-[0.5em] text-cream-100/70">
              SHYAM SHRINGAR
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* Gold scroll progress line. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const x = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return <motion.div style={{ scaleX: x }} className="fixed inset-x-0 top-0 z-[95] h-[3px] origin-left bg-gradient-to-r from-gold-600 via-gold-300 to-gold-600" />;
}

/* Soft gold cursor halo on desktop pointers. */
export function CursorGlow() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 300, damping: 30 });
  const sy = useSpring(y, { stiffness: 300, damping: 30 });
  const [on, setOn] = useState(false);
  const [hover, setHover] = useState(false);
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOn(true);
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setHover(!!(e.target as HTMLElement).closest("a,button"));
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [x, y]);
  if (!on) return null;
  return (
    <motion.div
      style={{ x: sx, y: sy }}
      animate={{ scale: hover ? 1.8 : 1, opacity: hover ? 0.9 : 0.6 }}
      className="pointer-events-none fixed left-0 top-0 z-[96] -ml-4 -mt-4 h-8 w-8 rounded-full border border-gold-500 mix-blend-multiply"
    />
  );
}

/* Floating gold dust for dark hero sections. Positions are fixed so server and client render the same. */
const DUST = Array.from({ length: 28 }, (_, i) => ({
  left: (i * 37) % 100,
  size: 2 + ((i * 7) % 5),
  delay: (i * 0.7) % 9,
  dur: 9 + ((i * 3) % 8),
}));
export function GoldDust() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {DUST.map((d, i) => (
        <motion.span
          key={i}
          className="absolute bottom-[-10px] rounded-full bg-gold-300"
          style={{ left: `${d.left}%`, width: d.size, height: d.size, boxShadow: "0 0 8px 2px rgba(241,223,168,.6)" }}
          animate={{ y: [0, -900], opacity: [0, 1, 1, 0], x: [0, i % 2 ? 30 : -30, 0] }}
          transition={{ duration: d.dur, delay: d.delay, repeat: Infinity, ease: "linear" }}
        />
      ))}
    </div>
  );
}

/* Search overlay with instant results. */
export function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (open) setTimeout(() => ref.current?.focus(), 100);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open, onClose]);
  const results = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return [];
    return products.filter((p) => (p.title + " " + p.category).toLowerCase().includes(s)).slice(0, 6);
  }, [q]);
  const popular = ["Laddu Gopal", "Mukut", "Bansuri", "Radhe Krishna", "Necklace", "Combo"];
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[85] bg-peacock-950/70 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            initial={{ y: -40 }}
            animate={{ y: 0 }}
            exit={{ y: -40 }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="mx-auto mt-24 max-h-[75vh] w-[min(92vw,760px)] overflow-y-auto rounded-3xl bg-cream-50 p-6 shadow-2xl ring-1 ring-gold-500/40"
          >
            <div className="flex items-center gap-3 border-b border-gold-500/30 pb-4">
              <Search className="h-5 w-5 text-gold-600" />
              <input
                ref={ref}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search for poshak, mukut, bansuri…"
                className="flex-1 bg-transparent font-display text-2xl text-peacock-900 outline-none placeholder:text-ink/30"
              />
              <button onClick={onClose} aria-label="Close search">
                <X className="text-ink/50" />
              </button>
            </div>
            {!q && (
              <div className="pt-5">
                <p className="font-royal text-[11px] tracking-[0.3em] text-peacock-600">POPULAR SEARCHES</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {popular.map((t) => (
                    <button key={t} onClick={() => setQ(t)} className="rounded-full border border-gold-500/40 px-4 py-1.5 text-sm text-peacock-800 hover:bg-gold-400/10">
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <ul className="mt-4 divide-y divide-gold-500/15">
              {results.map((p, i) => (
                <motion.li key={p.handle} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}>
                  <Link href={`/product/${p.handle}`} onClick={onClose} className="group flex items-center gap-4 py-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={img(p.images[0], 160)} alt="" className="h-16 w-14 rounded-lg object-cover" />
                    <span className="flex-1">
                      <span className="block font-display text-lg text-peacock-900 group-hover:text-gold-600">{shortTitle(p.title)}</span>
                      <span className="text-sm text-ink/60">{inr(p.price)}</span>
                    </span>
                    <ArrowRight className="h-4 w-4 text-gold-500 opacity-0 transition group-hover:opacity-100" />
                  </Link>
                </motion.li>
              ))}
            </ul>
            {q && !results.length && <p className="py-8 text-center text-ink/60">No pieces found for “{q}”.</p>}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* Desktop mega menu panel. */
export function MegaMenu({ open, onEnter, onLeave }: { open: boolean; onEnter: () => void; onLeave: () => void }) {
  const feature = byCategory("radhe-krishna")[2];
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          onMouseEnter={onEnter}
          onMouseLeave={onLeave}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
          className="absolute inset-x-0 top-full hidden border-t border-gold-500/20 bg-cream-50 shadow-2xl lg:block"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-[1fr_1fr_1fr_1.2fr] gap-8 px-5 py-10">
            {[categories.slice(0, 2), categories.slice(2, 4), categories.slice(4, 6)].map((col, i) => (
              <div key={i} className="space-y-6">
                {col.map((c) => {
                  const p = byCategory(c.slug)[0];
                  return (
                    <Link key={c.slug} href={`/shop?c=${c.slug}`} onClick={onLeave} className="group flex items-center gap-4">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={img(p.images[0], 160)} alt="" className="h-20 w-16 rounded-t-full rounded-b-lg object-cover ring-1 ring-gold-500/40 transition group-hover:scale-105" />
                      <span>
                        <span className="block font-hindi text-xs text-gold-600">{c.hindi}</span>
                        <span className="block font-display text-xl text-peacock-900 group-hover:text-gold-600">{c.name}</span>
                        <span className="block text-xs text-ink/55">{c.blurb}</span>
                      </span>
                    </Link>
                  );
                })}
              </div>
            ))}
            <Link href={`/product/${feature.handle}`} onClick={onLeave} className="group relative overflow-hidden rounded-3xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img(feature.images[0], 600)} alt="" className="h-56 w-full object-cover transition duration-1000 group-hover:scale-110" />
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-peacock-950/90 to-transparent p-5 text-cream-50">
                <p className="font-royal text-[10px] tracking-[0.3em] text-gold-300">FEATURED</p>
                <p className="font-display text-2xl">{shortTitle(feature.title)}</p>
                <p className="text-sm text-gold-300">{inr(feature.price)}</p>
              </div>
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* Scroll-driven shloka: each word lights up as you scroll. */
function Word({ w, progress, range }: { w: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  const color = useTransform(progress, range, ["#f2e8d2", "#e3c77a"]);
  return (
    <motion.span style={{ opacity, color }} className="mr-[0.3em] inline-block">
      {w}
    </motion.span>
  );
}

export function ShlokaScroll() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.4"] });
  const text = "Whatever you offer with love, a leaf, a flower, a fruit or water, I accept with joy.";
  const words = text.split(" ");
  return (
    <section ref={ref} className="paisley-bg grain relative overflow-hidden bg-peacock-950 px-5 py-32 text-center">
      <GoldDust />
      <p className="relative font-hindi text-2xl text-gold-400 sm:text-3xl">पत्रं पुष्पं फलं तोयं यो मे भक्त्या प्रयच्छति</p>
      <p className="relative mx-auto mt-10 max-w-4xl font-display text-4xl leading-snug sm:text-6xl">
        {words.map((w, i) => (
          <Word key={i} w={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
        ))}
      </p>
      <p className="relative mt-8 font-royal text-xs tracking-[0.4em] text-cream-100/60">BHAGAVAD GITA 9.26</p>
    </section>
  );
}

/* Recently viewed: stored locally, shown on product pages. */
export function useRecentlyViewed(current?: string) {
  const [list, setList] = useState<Product[]>([]);
  useEffect(() => {
    const prev: string[] = JSON.parse(localStorage.getItem("ss-recent") || "[]");
    const next = current ? [current, ...prev.filter((h) => h !== current)].slice(0, 8) : prev;
    localStorage.setItem("ss-recent", JSON.stringify(next));
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setList(next.filter((h) => h !== current).map(getProduct).filter(Boolean) as Product[]);
  }, [current]);
  return list;
}
