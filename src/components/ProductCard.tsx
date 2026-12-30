"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Heart, Eye } from "lucide-react";
import { discount, img, inr, shortTitle, type Product, categoryBySlug } from "@/lib/catalog";
import { useStore } from "@/lib/store";

export function ProductCard({ p, index = 0 }: { p: Product; index?: number }) {
  const { toggleWish, isWished, setQuickView } = useStore();
  const off = discount(p);
  const wished = isWished(p.handle);
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.8, delay: (index % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group relative"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-2xl bg-cream-200 ring-1 ring-gold-500/30">
        <Link href={`/product/${p.handle}`} aria-label={p.title}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={img(p.images[0], 700)}
            alt={p.title}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition duration-[1.2s] ease-out group-hover:scale-110 group-hover:opacity-0"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={img(p.images[1] ?? p.images[0], 700)}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full scale-110 object-cover opacity-0 transition duration-[1.2s] ease-out group-hover:scale-100 group-hover:opacity-100"
          />
        </Link>
        <div className="pointer-events-none absolute inset-0 rounded-t-[999px] rounded-b-2xl ring-1 ring-inset ring-gold-300/0 transition group-hover:ring-gold-300/70" />
        {off > 0 && (
          <span className="absolute left-1/2 top-5 -translate-x-1/2 rounded-full bg-peacock-900/85 px-3 py-1 font-royal text-[10px] tracking-widest text-gold-300 backdrop-blur">
            {off}% OFF
          </span>
        )}
        <button
          onClick={() => toggleWish(p.handle)}
          aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
          className="absolute right-3 top-1/4 grid h-10 w-10 place-items-center rounded-full bg-cream-50/90 text-peacock-800 shadow-md backdrop-blur transition hover:scale-110"
        >
          <Heart className={`h-4 w-4 ${wished ? "fill-lotus text-lotus" : ""}`} />
        </button>
        <button
          onClick={() => setQuickView(p.handle)}
          className="absolute inset-x-4 bottom-4 flex translate-y-4 items-center justify-center gap-2 rounded-full bg-peacock-900/90 py-3 text-xs font-semibold tracking-[0.2em] text-gold-300 opacity-0 backdrop-blur transition duration-500 group-hover:translate-y-0 group-hover:opacity-100 max-md:translate-y-0 max-md:opacity-100"
        >
          <Eye className="h-4 w-4" /> QUICK VIEW
        </button>
      </div>
      <Link href={`/product/${p.handle}`} className="mt-4 block text-center">
        <p className="font-royal text-[10px] tracking-[0.3em] text-peacock-600 uppercase">
          {categoryBySlug(p.category)?.name}
        </p>
        <h3 className="mt-1 font-display text-xl leading-snug text-peacock-900 transition group-hover:text-gold-600">
          {shortTitle(p.title)}
        </h3>
        <p className="mt-1 flex items-baseline justify-center gap-2">
          <span className="font-semibold text-peacock-800">{inr(p.price)}</span>
          {p.compareAt && <span className="text-sm text-ink/40 line-through">{inr(p.compareAt)}</span>}
        </p>
      </Link>
    </motion.article>
  );
}
