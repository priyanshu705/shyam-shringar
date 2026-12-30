"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { categories, discount, products, sizeKey, type CategorySlug } from "@/lib/catalog";
import { ProductCard } from "./ProductCard";
import { Divider, Mandala } from "./motifs";

const sorts = {
  featured: "Featured",
  "price-asc": "Price: low to high",
  "price-desc": "Price: high to low",
  discount: "Biggest savings",
} as const;
type Sort = keyof typeof sorts;

const prices = [
  { id: "u1000", label: "Under ₹1,000", test: (n: number) => n < 1000 },
  { id: "1-2k", label: "₹1,000 – ₹2,000", test: (n: number) => n >= 1000 && n <= 2000 },
  { id: "2k+", label: "Above ₹2,000", test: (n: number) => n > 2000 },
];

export function ShopView() {
  const params = useSearchParams();
  const router = useRouter();
  const cat = params.get("c") as CategorySlug | null;
  const sort = (params.get("sort") as Sort) || "featured";
  const [q, setQ] = useState("");
  const [price, setPrice] = useState<string | null>(null);
  const [size, setSize] = useState<number | null>(null);
  const [drawer, setDrawer] = useState(false);

  const set = (k: string, v: string | null) => {
    const sp = new URLSearchParams(params.toString());
    if (v) sp.set(k, v);
    else sp.delete(k);
    router.replace(`/shop${sp.size ? "?" + sp : ""}`, { scroll: false });
  };

  const list = useMemo(() => {
    let l = products.filter((p) => {
      if (cat && p.category !== cat) return false;
      if (q && !p.title.toLowerCase().includes(q.toLowerCase())) return false;
      if (price && !prices.find((x) => x.id === price)!.test(p.price)) return false;
      if (size !== null && !p.available.some((s) => sizeKey(s) === size)) return false;
      return true;
    });
    if (sort === "price-asc") l = [...l].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") l = [...l].sort((a, b) => b.price - a.price);
    if (sort === "discount") l = [...l].sort((a, b) => discount(b) - discount(a));
    return l;
  }, [cat, q, price, size, sort]);

  const current = categories.find((c) => c.slug === cat);

  const Filters = (
    <div className="space-y-9">
      <div>
        <p className="font-royal text-[11px] tracking-[0.3em] text-peacock-700">COLLECTION</p>
        <ul className="mt-4 space-y-2">
          <li>
            <button onClick={() => set("c", null)} className={`text-sm ${!cat ? "font-semibold text-gold-600" : "text-ink/70 hover:text-peacock-700"}`}>
              All Krishna shringar <span className="text-ink/40">({products.length})</span>
            </button>
          </li>
          {categories.map((c) => (
            <li key={c.slug}>
              <button onClick={() => set("c", c.slug)} className={`text-sm ${cat === c.slug ? "font-semibold text-gold-600" : "text-ink/70 hover:text-peacock-700"}`}>
                {c.name} <span className="text-ink/40">({products.filter((p) => p.category === c.slug).length})</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <p className="font-royal text-[11px] tracking-[0.3em] text-peacock-700">LADDU GOPAL SIZE</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {[0, 1, 2, 3, 4, 5, 6].map((n) => (
            <button
              key={n}
              onClick={() => setSize(size === n ? null : n)}
              className={`h-10 w-10 rounded-full border text-sm transition ${size === n ? "border-peacock-800 bg-peacock-800 text-gold-300" : "border-gold-500/40 hover:border-peacock-700"}`}
            >
              {n}
            </button>
          ))}
        </div>
        <p className="mt-2 text-[11px] text-ink/50">Size number (no.) of your Laddu Gopal</p>
      </div>
      <div>
        <p className="font-royal text-[11px] tracking-[0.3em] text-peacock-700">PRICE</p>
        <div className="mt-4 space-y-2">
          {prices.map((p) => (
            <label key={p.id} className="flex cursor-pointer items-center gap-3 text-sm text-ink/75">
              <input type="radio" name="price" checked={price === p.id} onChange={() => setPrice(p.id)} className="accent-[#0f4656]" />
              {p.label}
            </label>
          ))}
          {price && (
            <button onClick={() => setPrice(null)} className="text-xs text-gold-600 underline">
              Clear price
            </button>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <>
      <section className="paisley-bg relative overflow-hidden bg-peacock-900 py-20 text-center text-cream-50">
        <Mandala className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 animate-spin-slow text-gold-500/15" />
        <motion.div key={cat ?? "all"} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative px-5">
          <p className="font-hindi text-xl text-gold-400">{current?.hindi ?? "श्री कृष्ण श्रृंगार"}</p>
          <h1 className="mt-2 font-display text-5xl sm:text-6xl">{current?.name ?? "The Krishna Collection"}</h1>
          <p className="mt-3 text-cream-100/70">{current?.blurb ?? "Poshak, mukut, bansuri and shringar for Laddu Gopal and Radhe Krishna"}</p>
          <Divider className="mt-6" />
        </motion.div>
      </section>

      <div className="mx-auto max-w-7xl px-5 py-12">
        <div className="no-scrollbar -mx-5 mb-10 flex gap-2 overflow-x-auto px-5">
          {[{ slug: null, name: "All" }, ...categories].map((c) => (
            <button
              key={c.slug ?? "all"}
              onClick={() => set("c", c.slug)}
              className={`relative shrink-0 rounded-full border px-5 py-2 text-sm transition ${cat === c.slug ? "border-peacock-900 text-gold-300" : "border-gold-500/40 text-peacock-800"}`}
            >
              {cat === c.slug && <motion.span layoutId="chip" className="absolute inset-0 rounded-full bg-peacock-900" />}
              <span className="relative">{c.name}</span>
            </button>
          ))}
        </div>

        <div className="grid gap-12 lg:grid-cols-[240px_1fr]">
          <aside className="hidden lg:block">{Filters}</aside>
          <div>
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gold-500/25 pb-5">
              <div className="flex flex-1 items-center gap-2 rounded-full border border-gold-500/40 bg-cream-50 px-4 py-2.5 sm:max-w-xs">
                <Search className="h-4 w-4 text-ink/40" />
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search poshak, mukut…" className="flex-1 bg-transparent text-sm outline-none" />
              </div>
              <div className="flex items-center gap-3">
                <button onClick={() => setDrawer(true)} className="flex items-center gap-2 rounded-full border border-gold-500/40 px-4 py-2.5 text-sm lg:hidden">
                  <SlidersHorizontal className="h-4 w-4" /> Filters
                </button>
                <select value={sort} onChange={(e) => set("sort", e.target.value === "featured" ? null : e.target.value)} className="rounded-full border border-gold-500/40 bg-cream-50 px-4 py-2.5 text-sm outline-none">
                  {Object.entries(sorts).map(([k, v]) => (
                    <option key={k} value={k}>
                      {v}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <p className="mt-5 text-sm text-ink/55">{list.length} pieces</p>
            {list.length ? (
              <motion.div layout className="mt-6 grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3">
                <AnimatePresence>
                  {list.map((p, i) => (
                    <motion.div key={p.handle} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 0.95 }}>
                      <ProductCard p={p} index={i} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            ) : (
              <div className="py-24 text-center">
                <p className="font-display text-3xl text-peacock-900">Nothing matches yet</p>
                <button
                  onClick={() => {
                    setQ("");
                    setPrice(null);
                    setSize(null);
                    set("c", null);
                  }}
                  className="mt-4 text-sm text-gold-600 underline"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {drawer && (
          <motion.div className="fixed inset-0 z-[70] bg-peacock-950/50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDrawer(false)}>
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 260 }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="h-full w-80 overflow-y-auto bg-cream-50 p-6"
            >
              <div className="mb-8 flex items-center justify-between">
                <p className="font-display text-2xl text-peacock-900">Filters</p>
                <button onClick={() => setDrawer(false)} aria-label="Close filters">
                  <X />
                </button>
              </div>
              {Filters}
              <button onClick={() => setDrawer(false)} className="btn-gold mt-10 w-full rounded-full py-3 text-sm font-bold">
                Show {list.length} pieces
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
