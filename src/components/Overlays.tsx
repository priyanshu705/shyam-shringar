"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus, ShieldCheck, Trash2, X, ExternalLink } from "lucide-react";
import { checkoutUrl, discount, getProduct, img, inr, shortTitle } from "@/lib/catalog";
import { useStore } from "@/lib/store";
import { SizePicker, prettySize } from "./SizePicker";
import { Flute } from "./motifs";

const FREE_SHIP = 1001; // Devastram: free shipping in India on orders above ₹1000

export function CartDrawer() {
  const { cart, cartOpen, setCartOpen, setQty, remove, subtotal, savings } = useStore();
  const left = Math.max(0, FREE_SHIP - subtotal);
  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-[70] bg-peacock-950/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
          />
          <motion.aside
            className="fixed right-0 top-0 z-[71] flex h-full w-full max-w-md flex-col bg-cream-50 shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 260 }}
            data-lenis-prevent
          >
            <div className="paisley-bg relative bg-peacock-900 px-6 py-6 text-cream-50">
              <button onClick={() => setCartOpen(false)} className="absolute right-5 top-5" aria-label="Close cart">
                <X />
              </button>
              <p className="font-hindi text-gold-400">आपकी थाली</p>
              <h2 className="font-display text-3xl">Your Shringar Bag</h2>
              {cart.length > 0 && (
                <div className="mt-4">
                  <p className="text-xs text-cream-100/80">
                    {left > 0 ? (
                      <>Add <b className="text-gold-300">{inr(left)}</b> more for free shipping</>
                    ) : (
                      <>✨ You&apos;ve unlocked <b className="text-gold-300">free shipping</b></>
                    )}
                  </p>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-cream-50/15">
                    <motion.div
                      className="h-full bg-gradient-to-r from-gold-600 to-gold-300"
                      animate={{ width: `${Math.min(100, (subtotal / FREE_SHIP) * 100)}%` }}
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {cart.length === 0 ? (
                <div className="grid h-full place-items-center text-center">
                  <div>
                    <Flute className="mx-auto w-48 animate-float" />
                    <p className="mt-6 font-display text-2xl text-peacock-900">Your bag awaits Thakurji&apos;s shringar</p>
                    <Link
                      href="/shop"
                      onClick={() => setCartOpen(false)}
                      className="btn-gold mt-6 inline-block rounded-full px-8 py-3 text-sm font-semibold"
                    >
                      Explore the collection
                    </Link>
                  </div>
                </div>
              ) : (
                <ul className="divide-y divide-gold-500/20">
                  {cart.map((l) => (
                    <motion.li layout key={l.handle + l.size} className="flex gap-4 py-4">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={img(l.product.images[0], 200)} alt="" className="h-24 w-20 rounded-xl object-cover" />
                      <div className="flex-1">
                        <Link href={`/product/${l.handle}`} onClick={() => setCartOpen(false)} className="font-display text-lg leading-tight text-peacock-900">
                          {shortTitle(l.product.title)}
                        </Link>
                        {l.size && l.size !== "Default Title" && <p className="text-xs text-ink/60">Size: {prettySize(l.size)}</p>}
                        <div className="mt-2 flex items-center justify-between">
                          <div className="flex items-center rounded-full border border-gold-500/40">
                            <button className="p-2" onClick={() => setQty(l.handle, l.size, l.qty - 1)} aria-label="Decrease">
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-6 text-center text-sm">{l.qty}</span>
                            <button className="p-2" onClick={() => setQty(l.handle, l.size, l.qty + 1)} aria-label="Increase">
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <p className="font-semibold text-peacock-800">{inr(l.qty * l.product.price)}</p>
                        </div>
                      </div>
                      <button onClick={() => remove(l.handle, l.size)} className="self-start text-ink/40 hover:text-lotus" aria-label="Remove">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </motion.li>
                  ))}
                </ul>
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-gold-500/30 bg-cream-100 px-6 py-5">
                {savings > 0 && (
                  <p className="flex justify-between text-sm text-peacock-600">
                    <span>You save</span>
                    <span>−{inr(savings)}</span>
                  </p>
                )}
                <p className="mt-1 flex justify-between font-display text-2xl text-peacock-900">
                  <span>Subtotal</span>
                  <span>{inr(subtotal)}</span>
                </p>
                <p className="mt-1 text-xs text-ink/60">Extra 5% off on prepaid orders · COD available</p>
                <a
                  href={checkoutUrl(cart)}
                  target="_blank"
                  rel="noopener"
                  className="btn-gold mt-4 flex w-full items-center justify-center gap-2 rounded-full py-4 text-sm font-bold tracking-[0.2em]"
                >
                  SECURE CHECKOUT <ExternalLink className="h-4 w-4" />
                </a>
                <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-ink/60">
                  <ShieldCheck className="h-3.5 w-3.5 text-peacock-600" /> Completes on devastram.com with your bag pre-filled
                </p>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

export function QuickView() {
  const { quickView, setQuickView, add } = useStore();
  const p = quickView ? getProduct(quickView) : undefined;
  const [size, setSize] = useState("");
  const [i, setI] = useState(0);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSize(p?.available[0] ?? "");
    setI(0);
  }, [p]);
  return (
    <AnimatePresence>
      {p && (
        <motion.div
          className="fixed inset-0 z-[75] grid place-items-center bg-peacock-950/60 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setQuickView(null)}
        >
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="relative grid max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-cream-50 shadow-2xl md:grid-cols-2"
          >
            <button onClick={() => setQuickView(null)} className="absolute right-4 top-4 z-10 rounded-full bg-cream-50/80 p-1" aria-label="Close">
              <X />
            </button>
            <div className="bg-cream-200 p-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img(p.images[i], 900)} alt={p.title} className="aspect-[4/5] w-full rounded-2xl object-cover" />
              <div className="mt-3 flex gap-2">
                {p.images.map((src, j) => (
                  <button key={src} onClick={() => setI(j)} className={`overflow-hidden rounded-lg ring-2 ${i === j ? "ring-gold-500" : "ring-transparent"}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={img(src, 120)} alt="" className="h-16 w-14 object-cover" />
                  </button>
                ))}
              </div>
            </div>
            <div className="p-8">
              <h3 className="font-display text-3xl leading-tight text-peacock-900">{shortTitle(p.title)}</h3>
              <p className="mt-3 flex items-baseline gap-3">
                <span className="text-2xl font-semibold text-peacock-800">{inr(p.price)}</span>
                {p.compareAt && <span className="text-ink/40 line-through">{inr(p.compareAt)}</span>}
                {discount(p) > 0 && <span className="rounded-full bg-lotus/15 px-2 py-0.5 text-xs font-bold text-lotus">{discount(p)}% OFF</span>}
              </p>
              <p className="mt-4 line-clamp-4 text-sm leading-relaxed text-ink/70">{p.description.split("\n")[0]}</p>
              <div className="mt-6">
                <SizePicker sizes={p.sizes} available={p.available} value={size} onChange={setSize} />
              </div>
              <button onClick={() => add(p.handle, size || "Default Title")} className="btn-gold mt-8 w-full rounded-full py-4 text-sm font-bold tracking-[0.2em]">
                ADD TO BAG
              </button>
              <Link href={`/product/${p.handle}`} onClick={() => setQuickView(null)} className="mt-4 block text-center text-sm text-peacock-700 underline underline-offset-4">
                View full details
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Toast() {
  const { toast } = useStore();
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 40, opacity: 0 }}
          className="fixed bottom-6 left-1/2 z-[90] -translate-x-1/2 rounded-full bg-peacock-900 px-6 py-3 text-sm text-gold-300 shadow-xl"
        >
          {toast}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
