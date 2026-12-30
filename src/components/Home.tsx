"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowRight, BadgeCheck, Check, Gift, Quote, Sparkles, Truck } from "lucide-react";
import { byCategory, categories, img, inr, products, reviews, shortTitle, type CategorySlug, type Product } from "@/lib/catalog";
import { useStore } from "@/lib/store";
import { ProductCard } from "./ProductCard";
import { Divider, Flute, Mandala, PeacockFeather, SectionTitle } from "./motifs";
import { Reveal } from "./Reveal";
import { GoldDust } from "./Premium";

/* ───────────────────────── HERO ───────────────────────── */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yText = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const yImg = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const rx = useTransform(sy, (v) => v * -6);
  const ry = useTransform(sx, (v) => v * 6);

  const heroes = [byCategory("laddu-gopal")[1], byCategory("radhe-krishna")[2], byCategory("laddu-gopal")[2]];
  const words = ["Adorn", "your", "Kanha", "like", "the", "King", "of", "Vrindavan"];

  return (
    <section
      ref={ref}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      className="paisley-bg grain relative -mt-20 flex min-h-[100svh] items-center overflow-hidden bg-peacock-950 pt-20 text-cream-50"
    >
      <Mandala className="pointer-events-none absolute -right-40 top-1/2 h-[900px] w-[900px] -translate-y-1/2 animate-spin-slow text-gold-500/15" />
      <motion.div style={{ x: useTransform(sx, (v) => v * -40), y: useTransform(sy, (v) => v * -40) }} className="pointer-events-none absolute left-[44%] top-24 hidden xl:block">
        <PeacockFeather className="h-80 w-28 animate-float opacity-70" />
      </motion.div>
      <GoldDust />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-peacock-950 to-transparent" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-[1.1fr_1fr]">
        <motion.div style={{ y: yText, opacity: fade }}>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-hindi text-xl text-gold-400 sm:text-2xl"
          >
            ॥ श्री कृष्णः शरणं मम ॥
          </motion.p>
          <h1 className="mt-5 font-display text-5xl leading-[1.02] sm:text-7xl lg:text-[5.5rem]">
            {words.map((w, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 50, rotateX: -60 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ delay: 0.35 + i * 0.08, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className={`mr-[0.25em] inline-block ${w === "Kanha" || w === "Vrindavan" ? "gold-text italic" : ""}`}
              >
                {w}
              </motion.span>
            ))}
          </h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="mt-6 max-w-lg text-base leading-relaxed text-cream-100/75 sm:text-lg"
          >
            Hand-embroidered poshak, peacock mukut, golden bansuri and shringar, crafted for Laddu Gopal and the Yugal Sarkar.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4 }} className="mt-10 flex flex-wrap gap-4">
            <Link href="/shop" className="btn-gold group flex items-center gap-3 rounded-full px-8 py-4 text-sm font-bold tracking-[0.2em]">
              SHOP THE COLLECTION <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
            <Link href="#complete-look" className="rounded-full border border-gold-400/50 px-8 py-4 text-sm tracking-[0.2em] text-gold-300 transition hover:bg-gold-400/10">
              BUILD A SHRINGAR
            </Link>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.7 }} className="mt-12 flex gap-10 text-cream-100/80">
            {[
              ["15,000+", "devotees served"],
              ["500+", "unique designs"],
              ["3×", "quality checked"],
            ].map(([a, b]) => (
              <div key={b}>
                <p className="font-display text-3xl text-gold-300">{a}</p>
                <p className="text-xs tracking-wider">{b}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div style={{ y: yImg, rotateX: rx, rotateY: ry, transformPerspective: 1200 }} className="relative mx-auto h-[520px] w-full max-w-[520px] sm:h-[600px]">
          {heroes.map((p, i) => {
            const pos = [
              "left-1/2 top-0 z-20 h-[78%] w-[58%] -translate-x-1/2",
              "left-0 top-[22%] z-10 h-[58%] w-[42%]",
              "right-0 top-[30%] z-10 h-[58%] w-[42%]",
            ][i];
            return (
              <motion.div
                key={p.handle}
                initial={{ opacity: 0, y: 80, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.5 + i * 0.2, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                className={`absolute ${pos}`}
              >
                <Link href={`/product/${p.handle}`} className="group block h-full overflow-hidden rounded-t-[999px] rounded-b-3xl border border-gold-400/50 p-2 shadow-[0_30px_80px_-20px_rgba(0,0,0,.7)]">
                  <div className="relative h-full overflow-hidden rounded-t-[999px] rounded-b-2xl">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={img(p.images[0], 800)} alt={p.title} className="h-full w-full object-cover transition duration-[1.5s] group-hover:scale-110" />
                    {i === 0 && (
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-peacock-950/90 to-transparent p-5 pt-16 text-center">
                        <p className="font-display text-xl">{shortTitle(p.title)}</p>
                        <p className="text-sm text-gold-300">{inr(p.price)}</p>
                      </div>
                    )}
                  </div>
                </Link>
              </motion.div>
            );
          })}
          <Flute className="absolute -bottom-2 left-1/2 z-30 w-[80%] -translate-x-1/2 -rotate-6 drop-shadow-2xl" />
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-[10px] tracking-[0.4em] text-gold-300/70 md:block"
      >
        SCROLL
      </motion.div>
    </section>
  );
}

/* ───────────────────────── MARQUEE ───────────────────────── */
export function TrustMarquee() {
  const items = ["Hand Embroidered", "Premium Fabric", "Strong Stitching", "Triple Quality Checked", "Cash on Delivery", "7-Day Exchange", "Pan-India Shipping", "15,000+ Devotees"];
  return (
    <div className="overflow-hidden border-y border-gold-500/40 bg-gradient-to-r from-gold-600 via-gold-400 to-gold-600 py-3">
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap font-royal text-xs tracking-[0.3em] text-peacock-950">
        {[...items, ...items].map((t, i) => (
          <span key={i} className="flex items-center gap-10">
            {t} <span>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ───────────────────────── CATEGORIES ───────────────────────── */
export function ShopByForm() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24">
      <SectionTitle hindi="श्रृंगार संग्रह" eyebrow="Shop by Shringar" title="Everything for your Thakurji" />
      <div className="mt-16 grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3 lg:grid-cols-6">
        {categories.map((c, i) => {
          const p = byCategory(c.slug)[0];
          return (
            <Reveal key={c.slug} delay={i * 0.08}>
              <Link href={`/shop?c=${c.slug}`} className="group block text-center">
                <div className="relative mx-auto aspect-[3/4] overflow-hidden rounded-t-[999px] rounded-b-xl border border-gold-500/40 p-1.5 transition duration-500 group-hover:-translate-y-2 group-hover:shadow-[0_25px_50px_-20px_rgba(7,37,48,.5)]">
                  <div className="h-full overflow-hidden rounded-t-[999px] rounded-b-lg">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={img(p.images[0], 500)} alt={c.name} loading="lazy" className="h-full w-full object-cover transition duration-[1.2s] group-hover:scale-110" />
                  </div>
                </div>
                <p className="mt-4 font-hindi text-sm text-gold-600">{c.hindi}</p>
                <h3 className="font-display text-xl text-peacock-900">{c.name}</h3>
                <p className="mt-1 hidden text-xs text-ink/55 sm:block">{c.blurb}</p>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

/* ───────────────────────── FESTIVAL ───────────────────────── */
const FESTIVAL = { name: "Makar Sankranti", hindi: "मकर संक्रांति श्रृंगार उत्सव", date: new Date("2027-01-14T00:00:00+05:30") };

function useCountdown(target: Date) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const ms = Math.max(0, target.getTime() - (now ?? target.getTime()));
  return {
    d: Math.floor(ms / 864e5),
    h: Math.floor((ms / 36e5) % 24),
    m: Math.floor((ms / 6e4) % 60),
    s: Math.floor((ms / 1e3) % 60),
    ready: now !== null,
  };
}

export function FestivalBanner() {
  const c = useCountdown(FESTIVAL.date);
  const picks = [byCategory("radhe-krishna")[0], byCategory("laddu-gopal")[0], byCategory("mukut")[0]];
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#7a1f2b] via-[#a2283b] to-[#c4562b] text-cream-50">
      <Mandala className="absolute -left-32 -top-32 h-[500px] w-[500px] animate-spin-slow text-gold-300/20" />
      <Mandala className="absolute -bottom-40 -right-20 h-[520px] w-[520px] animate-spin-slow text-gold-300/15" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-2">
        <Reveal>
          <p className="flex items-center gap-2 font-royal text-xs tracking-[0.35em] text-gold-300">
            <Sparkles className="h-4 w-4" /> FESTIVE CAMPAIGN
          </p>
          <p className="mt-4 font-hindi text-2xl text-gold-300">{FESTIVAL.hindi}</p>
          <h2 className="mt-2 font-display text-5xl leading-tight sm:text-6xl">
            Dress Thakurji in gold <br className="hidden sm:block" />
            for <span className="italic text-gold-300">{FESTIVAL.name}</span>
          </h2>
          <p className="mt-5 max-w-md text-cream-100/85">
            Our luxe hand-embroidered edit for the first festival of the year. Orders dispatch in 2–3 working days, so order early to
            receive them before the festival.
          </p>
          <div className="mt-8 flex gap-3">
            {(
              [
                ["d", "Days"],
                ["h", "Hours"],
                ["m", "Mins"],
                ["s", "Secs"],
              ] as const
            ).map(([k, l]) => (
              <div key={k} className="w-20 rounded-2xl border border-gold-300/40 bg-black/15 py-3 text-center backdrop-blur">
                <AnimatePresence mode="popLayout">
                  <motion.p
                    key={c[k]}
                    initial={{ y: -12, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 12, opacity: 0 }}
                    className="font-display text-4xl text-gold-300 tabular-nums"
                  >
                    {c.ready ? String(c[k]).padStart(2, "0") : "--"}
                  </motion.p>
                </AnimatePresence>
                <p className="text-[10px] tracking-widest text-cream-100/70 uppercase">{l}</p>
              </div>
            ))}
          </div>
          <Link href="/shop?sort=discount" className="btn-gold mt-10 inline-flex items-center gap-3 rounded-full px-8 py-4 text-sm font-bold tracking-[0.2em]">
            SHOP THE FESTIVE EDIT <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
        <div className="grid grid-cols-3 gap-4">
          {picks.map((p, i) => (
            <Reveal key={p.handle} delay={0.15 * i} y={60} className={i === 1 ? "translate-y-10" : ""}>
              <Link href={`/product/${p.handle}`} className="group block overflow-hidden rounded-t-[999px] rounded-b-2xl border border-gold-300/50 p-1.5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img(p.images[0], 500)} alt={p.title} loading="lazy" className="aspect-[3/5] w-full rounded-t-[999px] rounded-b-xl object-cover transition duration-1000 group-hover:scale-105" />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── ROYAL EDIT (tabs) ───────────────────────── */
export function RoyalEdit() {
  const [tab, setTab] = useState<CategorySlug>("laddu-gopal");
  const list = byCategory(tab);
  return (
    <section className="mx-auto max-w-7xl px-5 py-24">
      <SectionTitle hindi="राजसी संग्रह" eyebrow="The Royal Edit" title="Most loved by devotees" />
      <div className="no-scrollbar mt-10 flex justify-start gap-2 overflow-x-auto pb-2 md:justify-center">
        {categories.map((c) => (
          <button
            key={c.slug}
            onClick={() => setTab(c.slug)}
            className={`relative shrink-0 rounded-full px-5 py-2.5 text-sm transition ${tab === c.slug ? "text-gold-300" : "text-peacock-800 hover:text-peacock-600"}`}
          >
            {tab === c.slug && <motion.span layoutId="tab" className="absolute inset-0 rounded-full bg-peacock-900" transition={{ type: "spring", damping: 25, stiffness: 300 }} />}
            <span className="relative">{c.name}</span>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
          className="mt-12 grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3 lg:grid-cols-5"
        >
          {list.map((p, i) => (
            <ProductCard key={p.handle} p={p} index={i} />
          ))}
        </motion.div>
      </AnimatePresence>
      <div className="mt-14 text-center">
        <Link href={`/shop?c=${tab}`} className="inline-flex items-center gap-2 border-b border-gold-500 pb-1 font-royal text-xs tracking-[0.3em] text-peacock-800">
          VIEW ALL <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </section>
  );
}

/* ───────────────────────── COMPLETE THE LOOK ───────────────────────── */
const lookSteps: { slug: CategorySlug; label: string }[] = [
  { slug: "laddu-gopal", label: "Poshak" },
  { slug: "mukut", label: "Mukut" },
  { slug: "bansuri", label: "Bansuri" },
  { slug: "shringar", label: "Haar" },
];

export function CompleteTheLook() {
  const { add } = useStore();
  const [sel, setSel] = useState<Record<string, string>>(() =>
    Object.fromEntries(lookSteps.map((s) => [s.slug, byCategory(s.slug)[0].handle])),
  );
  const chosen = useMemo(() => lookSteps.map((s) => products.find((p) => p.handle === sel[s.slug])!) as Product[], [sel]);
  const total = chosen.reduce((a, p) => a + p.price, 0);
  const mrp = chosen.reduce((a, p) => a + (p.compareAt ?? p.price), 0);
  const [done, setDone] = useState(false);

  return (
    <section id="complete-look" className="paisley-bg relative overflow-hidden bg-peacock-900 py-24 text-cream-50">
      <div className="mx-auto max-w-7xl px-5">
        <SectionTitle light hindi="सम्पूर्ण श्रृंगार" eyebrow="Interactive" title="Build Thakurji's complete shringar" />
        <div className="mt-14 grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div className="space-y-8">
            {lookSteps.map((s, i) => (
              <div key={s.slug}>
                <p className="mb-3 flex items-center gap-3 font-royal text-xs tracking-[0.3em] text-gold-300">
                  <span className="grid h-6 w-6 place-items-center rounded-full border border-gold-400 text-[10px]">{i + 1}</span>
                  CHOOSE {s.label.toUpperCase()}
                </p>
                <div className="no-scrollbar flex gap-3 overflow-x-auto pb-2">
                  {byCategory(s.slug).map((p) => {
                    const active = sel[s.slug] === p.handle;
                    return (
                      <button
                        key={p.handle}
                        onClick={() => setSel((x) => ({ ...x, [s.slug]: p.handle }))}
                        className={`relative w-24 shrink-0 overflow-hidden rounded-2xl border-2 transition ${active ? "border-gold-400 shadow-[0_0_25px_-5px_rgba(227,199,122,.7)]" : "border-transparent opacity-60 hover:opacity-100"}`}
                        title={p.title}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={img(p.images[0], 200)} alt={p.title} loading="lazy" className="aspect-square w-full object-cover" />
                        {active && (
                          <span className="absolute right-1 top-1 grid h-5 w-5 place-items-center rounded-full bg-gold-400 text-peacock-950">
                            <Check className="h-3 w-3" />
                          </span>
                        )}
                        <p className="bg-peacock-950/80 px-1 py-1 text-[10px]">{inr(p.price)}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="relative rounded-[2rem] border border-gold-400/40 bg-peacock-950/60 p-6 backdrop-blur">
            <div className="grid grid-cols-2 gap-3">
              {chosen.map((p, i) => (
                <AnimatePresence mode="wait" key={lookSteps[i].slug}>
                  <motion.div
                    key={p.handle}
                    initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="overflow-hidden rounded-2xl"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={img(p.images[0], 400)} alt="" className="aspect-square w-full object-cover" />
                  </motion.div>
                </AnimatePresence>
              ))}
            </div>
            <ul className="mt-5 space-y-1.5 text-sm text-cream-100/80">
              {chosen.map((p, i) => (
                <li key={p.handle} className="flex justify-between gap-4">
                  <span className="truncate">
                    <span className="text-gold-300">{lookSteps[i].label}:</span> {shortTitle(p.title)}
                  </span>
                  <span>{inr(p.price)}</span>
                </li>
              ))}
            </ul>
            <Divider className="my-5" />
            <div className="flex items-end justify-between">
              <div>
                <p className="text-xs tracking-widest text-cream-100/60 uppercase">Complete look</p>
                <p className="font-display text-4xl text-gold-300">{inr(total)}</p>
              </div>
              <p className="text-right text-sm text-cream-100/60">
                MRP <span className="line-through">{inr(mrp)}</span>
                <br />
                <span className="text-gold-300">You save {inr(mrp - total)}</span>
              </p>
            </div>
            <button
              onClick={() => {
                chosen.forEach((p) => add(p.handle, p.available[0] ?? "Default Title"));
                setDone(true);
              }}
              className="btn-gold mt-6 flex w-full items-center justify-center gap-2 rounded-full py-4 text-sm font-bold tracking-[0.2em]"
            >
              {done ? <Check className="h-4 w-4" /> : <Gift className="h-4 w-4" />} ADD COMPLETE SHRINGAR
            </button>
            <p className="mt-3 text-center text-[11px] text-cream-100/50">Sizes default to the first available. You can change them in your bag or on each product page.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── CRAFT STORY ───────────────────────── */
export function CraftStory() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-40, 60]);
  const lg = byCategory("laddu-gopal");
  return (
    <section ref={ref} className="mx-auto grid max-w-7xl items-center gap-16 px-5 py-28 lg:grid-cols-2">
      <div className="relative h-[560px]">
        <motion.div style={{ y: y1 }} className="absolute left-0 top-0 h-[78%] w-[65%] overflow-hidden rounded-t-[999px] rounded-b-3xl border border-gold-500/40 p-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={img(lg[3].images[1] ?? lg[3].images[0], 800)} alt="Hand embroidery detail" loading="lazy" className="h-full w-full rounded-t-[999px] rounded-b-2xl object-cover" />
        </motion.div>
        <motion.div style={{ y: y2 }} className="absolute bottom-0 right-0 h-[55%] w-[50%] overflow-hidden rounded-3xl border-4 border-cream-50 shadow-2xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={img(lg[4].images[2] ?? lg[4].images[0], 600)} alt="Zari and stone work" loading="lazy" className="h-full w-full object-cover" />
        </motion.div>
        <div className="absolute -bottom-6 left-6 rounded-2xl bg-peacock-900 px-6 py-4 text-cream-50 shadow-xl">
          <p className="font-display text-4xl text-gold-300">3×</p>
          <p className="text-xs tracking-widest">QUALITY CHECKED</p>
        </div>
      </div>
      <Reveal>
        <p className="font-hindi text-xl text-gold-600">प्रेम से बुना, भक्ति से सजा</p>
        <p className="mt-2 font-royal text-xs tracking-[0.35em] text-peacock-600">WOVEN WITH LOVE · ADORNED WITH DEVOTION</p>
        <h2 className="mt-4 font-display text-5xl leading-tight text-peacock-900">Every stitch is a small act of seva</h2>
        <p className="mt-6 leading-relaxed text-ink/70">
          Each poshak is hand embroidered with zari, sequins and stonework on premium fabric, then quality checked three times before it
          leaves our studio. What began as one mother&apos;s devotion has grown into a house trusted by more than 15,000 families
          to dress their Thakurji.
        </p>
        <div className="mt-10 grid grid-cols-3 gap-6 border-t border-gold-500/30 pt-8">
          {[
            ["Premium fabric", "Velvet, woollen & embroidered fabrics"],
            ["Strong stitching", "Built for daily seva and festivals"],
            ["Perfect sizing", "0 no to 8 no, idols of 2″ to 14″"],
          ].map(([a, b]) => (
            <div key={a}>
              <BadgeCheck className="h-6 w-6 text-gold-500" />
              <p className="mt-2 font-display text-lg text-peacock-900">{a}</p>
              <p className="text-xs text-ink/60">{b}</p>
            </div>
          ))}
        </div>
        <Link href="/about" className="mt-10 inline-flex items-center gap-2 border-b border-gold-500 pb-1 font-royal text-xs tracking-[0.3em] text-peacock-800">
          READ OUR STORY <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </Reveal>
    </section>
  );
}

/* ───────────────────────── REVIEWS (real, from Devastram's Judge.me) ───────────────────────── */
export function Reviews() {
  return (
    <section className="bg-cream-100 py-24">
      <div className="mx-auto max-w-7xl px-5">
        <SectionTitle hindi="भक्तों के शब्द" eyebrow="Words from devotees" title="Blessed by 15,000+ families" />
        <p className="mt-4 text-center text-sm text-ink/60">Real words from devastram.com, from 208 published reviews</p>
        <div className="mt-14 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {reviews.map((r, i) => (
            <Reveal key={i} delay={(i % 3) * 0.1} className="mb-5 break-inside-avoid">
              <figure className="relative rounded-3xl border border-gold-500/25 bg-cream-50 p-7 shadow-[0_20px_40px_-30px_rgba(7,37,48,.5)]">
                <Quote className="absolute right-6 top-6 h-8 w-8 text-gold-400/40" />
                {r.title && r.title !== r.body && !r.body.startsWith(r.title) && <p className="font-display text-xl text-peacock-900">{r.title}</p>}
                <blockquote className="mt-2 leading-relaxed text-ink/75">{r.body}</blockquote>
                <figcaption className="mt-5 flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-peacock-800 font-display text-lg text-gold-300">{r.name[0]}</span>
                  <span>
                    <span className="block text-sm font-semibold text-peacock-900">{r.name}</span>
                    <span className="block text-xs text-ink/50">on {r.product}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── LOOKBOOK ───────────────────────── */
export function Lookbook() {
  const pics = products.filter((_, i) => i % 3 === 0).slice(0, 8);
  return (
    <section className="py-24">
      <SectionTitle hindi="दर्शन" eyebrow="Darshan lookbook" title="A glimpse of the divine wardrobe" />
      <div className="no-scrollbar mt-14 flex gap-5 overflow-x-auto px-5 pb-4">
        {pics.map((p, i) => (
          <Link key={p.handle} href={`/product/${p.handle}`} className={`group relative shrink-0 overflow-hidden rounded-3xl ${i % 2 ? "mt-12 h-80 w-60" : "h-96 w-72"}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img(p.images[2] ?? p.images[0], 600)} alt={p.title} loading="lazy" className="h-full w-full object-cover transition duration-[1.4s] group-hover:scale-110" />
            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-peacock-950/80 via-transparent p-5 opacity-0 transition duration-500 group-hover:opacity-100">
              <p className="font-display text-xl text-cream-50">{shortTitle(p.title)}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* ───────────────────────── SERVICE STRIP + NEWSLETTER ───────────────────────── */
export function Satsang() {
  const [sent, setSent] = useState(false);
  return (
    <section className="mx-auto max-w-7xl px-5 pb-24">
      <div className="grid gap-5 sm:grid-cols-3">
        {[
          [Truck, "Free shipping", "On orders above ₹1000 across India"],
          [Gift, "5% off prepaid", "Extra savings when you pay online"],
          [BadgeCheck, "7-day exchange", "Easy pickup from your doorstep"],
        ].map(([Icon, a, b]) => {
          const I = Icon as typeof Truck;
          return (
            <div key={a as string} className="flex items-center gap-4 rounded-2xl border border-gold-500/30 p-6">
              <I className="h-8 w-8 shrink-0 text-gold-500" />
              <div>
                <p className="font-display text-xl text-peacock-900">{a as string}</p>
                <p className="text-sm text-ink/60">{b as string}</p>
              </div>
            </div>
          );
        })}
      </div>
      <div className="paisley-bg relative mt-10 overflow-hidden rounded-[2.5rem] bg-peacock-900 px-6 py-16 text-center text-cream-50">
        <PeacockFeather className="absolute -left-6 -top-10 h-72 w-24 rotate-[-25deg] opacity-50" />
        <PeacockFeather className="absolute -bottom-10 -right-4 h-72 w-24 rotate-[155deg] opacity-50" />
        <p className="font-hindi text-xl text-gold-400">सत्संग से जुड़ें</p>
        <h2 className="mt-2 font-display text-4xl sm:text-5xl">Join the Satsang</h2>
        <p className="mx-auto mt-3 max-w-md text-cream-100/70">New poshak launches, festival edits and seva reminders, delivered with love.</p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
          className="mx-auto mt-8 flex max-w-md gap-2 rounded-full border border-gold-400/40 bg-peacock-950/50 p-1.5"
        >
          <input required type="email" placeholder="Your email" className="flex-1 bg-transparent px-5 text-sm outline-none placeholder:text-cream-100/40" />
          <button className="btn-gold rounded-full px-6 py-3 text-xs font-bold tracking-widest">{sent ? "RADHE RADHE 🙏" : "SUBSCRIBE"}</button>
        </form>
      </div>
    </section>
  );
}
