"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { getProduct, type Product } from "./catalog";

export type CartLine = { handle: string; size: string; qty: number };
export type CartItem = CartLine & { product: Product };

type Ctx = {
  cart: CartItem[];
  wishlist: string[];
  cartOpen: boolean;
  setCartOpen: (v: boolean) => void;
  add: (handle: string, size: string, qty?: number) => void;
  setQty: (handle: string, size: string, qty: number) => void;
  remove: (handle: string, size: string) => void;
  toggleWish: (handle: string) => void;
  isWished: (handle: string) => boolean;
  count: number;
  subtotal: number;
  savings: number;
  quickView: string | null;
  setQuickView: (h: string | null) => void;
  toast: string | null;
};

const StoreCtx = createContext<Ctx | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [quickView, setQuickView] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLines(JSON.parse(localStorage.getItem("ss-cart") || "[]"));
      setWishlist(JSON.parse(localStorage.getItem("ss-wish") || "[]"));
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) localStorage.setItem("ss-cart", JSON.stringify(lines));
  }, [lines, ready]);
  useEffect(() => {
    if (ready) localStorage.setItem("ss-wish", JSON.stringify(wishlist));
  }, [wishlist, ready]);

  const flash = (m: string) => {
    setToast(m);
    setTimeout(() => setToast(null), 2200);
  };

  const cart: CartItem[] = lines
    .map((l) => ({ ...l, product: getProduct(l.handle)! }))
    .filter((l) => l.product);

  const value: Ctx = {
    cart,
    wishlist,
    cartOpen,
    setCartOpen,
    quickView,
    setQuickView,
    toast,
    add: (handle, size, qty = 1) => {
      setLines((ls) => {
        const i = ls.findIndex((l) => l.handle === handle && l.size === size);
        if (i >= 0) return ls.map((l, j) => (j === i ? { ...l, qty: l.qty + qty } : l));
        return [...ls, { handle, size, qty }];
      });
      setQuickView(null);
      setCartOpen(true);
    },
    setQty: (handle, size, qty) =>
      setLines((ls) =>
        ls.map((l) => (l.handle === handle && l.size === size ? { ...l, qty: Math.max(1, qty) } : l)),
      ),
    remove: (handle, size) => setLines((ls) => ls.filter((l) => !(l.handle === handle && l.size === size))),
    toggleWish: (handle) =>
      setWishlist((w) => {
        const has = w.includes(handle);
        flash(has ? "Removed from wishlist" : "Added to wishlist ♡");
        return has ? w.filter((x) => x !== handle) : [...w, handle];
      }),
    isWished: (h) => wishlist.includes(h),
    count: cart.reduce((a, l) => a + l.qty, 0),
    subtotal: cart.reduce((a, l) => a + l.qty * l.product.price, 0),
    savings: cart.reduce((a, l) => a + l.qty * ((l.product.compareAt ?? l.product.price) - l.product.price), 0),
  };

  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>;
}

export function useStore() {
  const c = useContext(StoreCtx);
  if (!c) throw new Error("useStore outside provider");
  return c;
}
