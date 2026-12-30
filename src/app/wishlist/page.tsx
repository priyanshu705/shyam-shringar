"use client";

import Link from "next/link";
import { getProduct, type Product } from "@/lib/catalog";
import { useStore } from "@/lib/store";
import { ProductCard } from "@/components/ProductCard";
import { SectionTitle, PeacockFeather } from "@/components/motifs";

export default function WishlistPage() {
  const { wishlist } = useStore();
  const items = wishlist.map(getProduct).filter(Boolean) as Product[];
  return (
    <section className="mx-auto min-h-[60vh] max-w-7xl px-5 py-20">
      <SectionTitle hindi="मेरी पसंद" eyebrow="Wishlist" title="Saved for Thakurji" />
      {items.length ? (
        <div className="mt-14 grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-4">
          {items.map((p, i) => (
            <ProductCard key={p.handle} p={p} index={i} />
          ))}
        </div>
      ) : (
        <div className="mt-16 text-center">
          <PeacockFeather className="mx-auto h-48 w-16 animate-float" />
          <p className="mt-6 font-display text-2xl text-peacock-900">Your wishlist is empty</p>
          <p className="mt-2 text-sm text-ink/60">Tap the ♡ on any piece to save it here.</p>
          <Link href="/shop" className="btn-gold mt-8 inline-block rounded-full px-8 py-3 text-sm font-semibold">
            Explore the collection
          </Link>
        </div>
      )}
    </section>
  );
}
