"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, ExternalLink, Heart, Minus, Plus, RefreshCw, ShieldCheck, Truck, Wallet } from "lucide-react";
import { categoryBySlug, checkoutUrl, discount, img, inr, shortTitle, type Product } from "@/lib/catalog";
import { useStore } from "@/lib/store";
import { SizePicker } from "./SizePicker";
import { ProductCard } from "./ProductCard";
import { Divider, SectionTitle } from "./motifs";
import { useRecentlyViewed } from "./Premium";

function Accordion({ title, children, open: o = false }: { title: string; children: React.ReactNode; open?: boolean }) {
  const [open, setOpen] = useState(o);
  return (
    <div className="border-b border-gold-500/25">
      <button onClick={() => setOpen(!open)} className="flex w-full items-center justify-between py-4 text-left font-display text-xl text-peacock-900">
        {title}
        <ChevronDown className={`h-4 w-4 transition ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <div className="pb-5 text-sm leading-relaxed text-ink/70">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function ProductView({ p, same, look }: { p: Product; same: Product[]; look: Product[] }) {
  const { add, toggleWish, isWished } = useStore();
  const recent = useRecentlyViewed(p.handle);
  const [i, setI] = useState(0);
  const [size, setSize] = useState(p.available[0] ?? "Default Title");
  const [qty, setQty] = useState(1);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const off = discount(p);
  const cat = categoryBySlug(p.category)!;
  const lines = p.description.split("\n").filter(Boolean);
  const intro = lines.filter((l) => !l.startsWith("•"));
  const bullets = lines.filter((l) => l.startsWith("•")).map((l) => l.replace(/^•\s*/, ""));

  return (
    <>
      <div className="mx-auto max-w-7xl px-5 pt-8 text-xs text-ink/50">
        <Link href="/">Home</Link> / <Link href={`/shop?c=${p.category}`}>{cat.name}</Link> / <span className="text-peacock-800">{shortTitle(p.title)}</span>
      </div>
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-8 lg:grid-cols-[1.15fr_1fr]">
        <div className="flex flex-col-reverse gap-4 md:flex-row lg:sticky lg:top-24 lg:self-start">
          <div className="no-scrollbar flex gap-3 overflow-x-auto md:flex-col">
            {p.images.map((src, j) => (
              <button key={src} onClick={() => setI(j)} className={`shrink-0 overflow-hidden rounded-xl ring-2 transition ${i === j ? "ring-gold-500" : "ring-transparent opacity-60 hover:opacity-100"}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img(src, 160)} alt="" className="h-24 w-20 object-cover" />
              </button>
            ))}
          </div>
          <div
            className="relative flex-1 cursor-zoom-in overflow-hidden rounded-t-[999px] rounded-b-3xl border border-gold-500/40 bg-cream-200 p-2"
            onMouseMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
            }}
            onMouseLeave={() => setZoom(null)}
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-2xl">
              <AnimatePresence mode="wait">
                { }
                <motion.img
                  key={i}
                  src={img(p.images[i], 1200)}
                  alt={p.title}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: zoom ? 2 : 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: zoom ? 0.2 : 0.6 }}
                  style={zoom ? { transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>
            </div>
            {off > 0 && (
              <span className="absolute left-1/2 top-8 -translate-x-1/2 rounded-full bg-peacock-900/90 px-4 py-1.5 font-royal text-xs tracking-widest text-gold-300">
                {off}% OFF
              </span>
            )}
          </div>
        </div>

        <div>
          <p className="font-hindi text-gold-600">{cat.hindi}</p>
          <p className="font-royal text-[11px] tracking-[0.3em] text-peacock-600 uppercase">{cat.name}</p>
          <h1 className="mt-3 font-display text-4xl leading-tight text-peacock-900 sm:text-5xl">{shortTitle(p.title)}</h1>
          <div className="mt-5 flex items-baseline gap-3">
            <span className="text-3xl font-semibold text-peacock-800">{inr(p.price)}</span>
            {p.compareAt && <span className="text-lg text-ink/40 line-through">{inr(p.compareAt)}</span>}
            {off > 0 && <span className="rounded-full bg-lotus/15 px-3 py-1 text-xs font-bold text-lotus">Save {inr(p.compareAt! - p.price)}</span>}
          </div>
          <p className="mt-1 text-xs text-ink/50">Inclusive of all taxes · Extra 5% off with prepaid</p>
          <Divider className="my-7 justify-start" />
          {intro[0] && <p className="leading-relaxed text-ink/75">{intro[0]}</p>}

          <div className="mt-8">
            <SizePicker sizes={p.sizes} available={p.available} value={size} onChange={setSize} />
          </div>

          <div className="mt-8 flex gap-3">
            <div className="flex items-center rounded-full border border-gold-500/50">
              <button className="p-4" onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease">
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-6 text-center">{qty}</span>
              <button className="p-4" onClick={() => setQty(qty + 1)} aria-label="Increase">
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <button onClick={() => add(p.handle, size, qty)} className="btn-gold flex-1 rounded-full text-sm font-bold tracking-[0.2em]">
              ADD TO BAG
            </button>
            <button onClick={() => toggleWish(p.handle)} aria-label="Wishlist" className="grid w-14 place-items-center rounded-full border border-gold-500/50">
              <Heart className={`h-5 w-5 ${isWished(p.handle) ? "fill-lotus text-lotus" : "text-peacock-800"}`} />
            </button>
          </div>
          <a
            href={checkoutUrl([{ product: p, size, qty }])}
            target="_blank"
            rel="noopener"
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-peacock-900 py-4 text-sm font-bold tracking-[0.2em] text-gold-300 transition hover:bg-peacock-800"
          >
            BUY NOW <ExternalLink className="h-4 w-4" />
          </a>

          <div className="mt-8 grid grid-cols-2 gap-3 text-sm">
            {[
              [Truck, "Dispatch in 2–3 days", "Free above ₹1000"],
              [Wallet, "Cash on Delivery", "+5% off prepaid"],
              [RefreshCw, "7-day exchange", "Doorstep pickup"],
              [ShieldCheck, "Triple quality check", "Premium stitching"],
            ].map(([Icon, a, b]) => {
              const I = Icon as typeof Truck;
              return (
                <div key={a as string} className="flex items-center gap-3 rounded-2xl bg-cream-100 p-4">
                  <I className="h-5 w-5 shrink-0 text-gold-600" />
                  <div>
                    <p className="font-semibold text-peacock-900">{a as string}</p>
                    <p className="text-xs text-ink/55">{b as string}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8">
            <Accordion title="Description" open>
              {intro.slice(1).map((l) => (
                <p key={l} className="mb-2">
                  {l}
                </p>
              ))}
              {bullets.length > 0 && (
                <ul className="mt-2 space-y-1.5">
                  {bullets.map((b) => (
                    <li key={b} className="flex gap-2">
                      <span className="text-gold-500">✦</span> {b}
                    </li>
                  ))}
                </ul>
              )}
              {!intro.slice(1).length && !bullets.length && <p>{intro[0]}</p>}
            </Accordion>
            <Accordion title="Shipping & exchange">
              Dispatched within 2–3 working days and delivered in 7–10 working days across India. Free shipping on orders above ₹1000. Exchange
              requests within 7 days of delivery (₹150 processing fee). See{" "}
              <a className="text-gold-600 underline" href="https://www.devastram.com/policies/refund-policy" target="_blank" rel="noopener">
                full policy
              </a>
              .
            </Accordion>
          </div>
          <a href={p.url} target="_blank" rel="noopener" className="mt-6 inline-flex items-center gap-1.5 text-xs text-ink/50 underline">
            View on devastram.com <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </section>

      {look.length > 0 && (
        <section className="paisley-bg bg-peacock-900 py-20 text-cream-50">
          <div className="mx-auto max-w-7xl px-5">
            <SectionTitle light hindi="सम्पूर्ण श्रृंगार" eyebrow="Complete the look" title="Pair it with" />
            <div className="mt-12 grid gap-5 sm:grid-cols-3">
              {look.map((x) => (
                <Link key={x.handle} href={`/product/${x.handle}`} className="group flex items-center gap-4 rounded-3xl border border-gold-400/30 bg-peacock-950/40 p-4 transition hover:border-gold-400">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img(x.images[0], 240)} alt="" className="h-24 w-24 rounded-2xl object-cover" />
                  <div>
                    <p className="text-[10px] tracking-widest text-gold-300/70 uppercase">{categoryBySlug(x.category)?.name}</p>
                    <p className="font-display text-xl leading-tight">{shortTitle(x.title)}</p>
                    <p className="text-sm text-gold-300">{inr(x.price)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {same.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 py-24">
          <SectionTitle hindi="आपको यह भी पसंद आएगा" eyebrow="You may also love" title={`More ${cat.name}`} />
          <div className="mt-12 grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-4">
            {same.map((x, j) => (
              <ProductCard key={x.handle} p={x} index={j} />
            ))}
          </div>
        </section>
      )}

      {recent.length > 0 && (
        <section className="border-t border-gold-500/20 bg-cream-100 py-16">
          <div className="mx-auto max-w-7xl px-5">
            <p className="text-center font-royal text-xs tracking-[0.35em] text-peacock-600">RECENTLY VIEWED</p>
            <div className="no-scrollbar mt-8 flex justify-center gap-5 overflow-x-auto">
              {recent.slice(0, 6).map((x) => (
                <Link key={x.handle} href={`/product/${x.handle}`} className="group w-36 shrink-0 text-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img(x.images[0], 300)} alt="" className="aspect-[4/5] w-full rounded-t-full rounded-b-xl object-cover ring-1 ring-gold-500/30 transition group-hover:-translate-y-1" />
                  <p className="mt-2 truncate font-display text-base text-peacock-900">{shortTitle(x.title)}</p>
                  <p className="text-xs text-ink/60">{inr(x.price)}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-3 border-t border-gold-500/30 bg-cream-50/95 p-3 pr-24 backdrop-blur md:hidden">
        <div className="flex-1">
          <p className="truncate text-xs text-ink/60">{shortTitle(p.title)}</p>
          <p className="font-semibold text-peacock-900">{inr(p.price)}</p>
        </div>
        <button onClick={() => add(p.handle, size, qty)} className="btn-gold rounded-full px-6 py-3 text-xs font-bold tracking-widest">
          ADD TO BAG
        </button>
      </div>
    </>
  );
}
