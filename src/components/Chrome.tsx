"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Heart, Menu, Search, ShoppingBag, X, Phone, Mail, MapPin } from "lucide-react";
import { categories } from "@/lib/catalog";
import { useStore } from "@/lib/store";
import { PeacockFeather } from "./motifs";
import { MegaMenu, SearchOverlay } from "./Premium";

const announcements = [
  "✦ Extra 5% off on every prepaid order ✦",
  "✦ Free shipping across India on orders above ₹1000 ✦",
  "✦ Dispatched in 2–3 working days · Cash on Delivery available ✦",
  "✦ Easy 7-day exchange · Triple quality checked ✦",
];

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-2" aria-label="Shyam Shringar home">
      <PeacockFeather className="h-10 w-4 -rotate-12 transition group-hover:rotate-0" />
      <span className="leading-none">
        <span className={`block font-royal text-[15px] tracking-[0.14em] sm:text-xl sm:tracking-[0.18em] ${light ? "text-cream-50" : "text-peacock-900"}`}>
          SHYAM SHRINGAR
        </span>
        <span className={`block font-hindi text-[11px] ${light ? "text-gold-300" : "text-gold-600"}`}>श्याम श्रृंगार · by Devastram</span>
      </span>
    </Link>
  );
}

export function Header() {
  const { count, setCartOpen, wishlist } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState(0);
  const [search, setSearch] = useState(false);
  const [mega, setMega] = useState(false);
  const path = usePathname();
  const overHero = path === "/" && !scrolled;

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    const t = setInterval(() => setMsg((m) => (m + 1) % announcements.length), 3500);
    return () => {
      window.removeEventListener("scroll", on);
      clearInterval(t);
    };
  }, []);
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setOpen(false), [path]);

  const nav = [
    { href: "/shop", label: "Shop All" },
    { href: "/shop?c=laddu-gopal", label: "Laddu Gopal" },
    { href: "/shop?c=radhe-krishna", label: "Radhe Krishna" },
    { href: "/shop?c=mukut", label: "Mukut & Bansuri" },
    { href: "/shop?c=shringar", label: "Shringar" },
    { href: "/about", label: "Our Story" },
  ];

  return (
    <>
      <div className="relative z-50 h-9 overflow-hidden bg-peacock-950 px-3 text-center text-[10px] tracking-[0.08em] text-gold-300 sm:text-[11px] sm:tracking-[0.2em]">
        <AnimatePresence mode="wait">
          <motion.p
            key={msg}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            className="truncate leading-9"
          >
            {announcements[msg]}
          </motion.p>
        </AnimatePresence>
      </div>
      <header
        onMouseLeave={() => setMega(false)}
        className={`sticky top-0 z-50 transition-all duration-500 ${
          overHero && !mega ? "bg-transparent" : mega ? "border-b border-gold-500/20 bg-cream-50" : "border-b border-gold-500/20 bg-cream-50/85 shadow-[0_8px_30px_-20px_rgba(7,37,48,.5)] backdrop-blur-xl"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5">
          <button className="lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu">
            <Menu className={overHero && !mega ? "text-cream-50" : "text-peacock-900"} />
          </button>
          <Logo light={overHero && !mega} />
          <nav className="hidden items-center gap-7 lg:flex">
            {nav.map((n, i) => (
              <Link
                key={n.href}
                href={n.href}
                onMouseEnter={() => setMega(i === 0)}
                className={`group relative text-[13px] font-medium tracking-wide ${overHero && !mega ? "text-cream-50" : "text-peacock-900"}`}
              >
                {n.label}
                {i === 0 && <span className="ml-1 text-[9px] text-gold-500">▼</span>}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold-500 transition-all duration-500 group-hover:w-full" />
              </Link>
            ))}
          </nav>
          <div className={`flex items-center gap-4 ${overHero && !mega ? "text-cream-50" : "text-peacock-900"}`}>
            <button onClick={() => setSearch(true)} aria-label="Search">
              <Search className="h-5 w-5" />
            </button>
            <Link href="/wishlist" aria-label="Wishlist" className="relative">
              <Heart className="h-5 w-5" />
              {wishlist.length > 0 && (
                <span className="absolute -right-2 -top-2 grid h-4 w-4 place-items-center rounded-full bg-lotus text-[9px] text-white">
                  {wishlist.length}
                </span>
              )}
            </Link>
            <button onClick={() => setCartOpen(true)} aria-label="Open bag" className="relative">
              <ShoppingBag className="h-5 w-5" />
              <AnimatePresence>
                {count > 0 && (
                  <motion.span
                    key={count}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -right-2 -top-2 grid h-4 w-4 place-items-center rounded-full bg-gold-500 text-[9px] font-bold text-peacock-950"
                  >
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
        <MegaMenu open={mega} onEnter={() => setMega(true)} onLeave={() => setMega(false)} />
      </header>
      <SearchOverlay open={search} onClose={() => setSearch(false)} />

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] bg-peacock-950/95 p-8 text-cream-50 backdrop-blur paisley-bg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button onClick={() => setOpen(false)} className="absolute right-6 top-6" aria-label="Close menu">
              <X />
            </button>
            <Logo light />
            <ul className="mt-12 space-y-5">
              {nav.map((n, i) => (
                <motion.li key={n.href} initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.05 * i }}>
                  <Link href={n.href} className="font-display text-4xl">
                    {n.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function Footer() {
  return (
    <footer className="paisley-bg relative overflow-hidden bg-peacock-950 text-cream-100">
      <div className="border-y border-gold-500/20">
        <div className="mx-auto max-w-7xl px-5 py-14 text-center">
          <p className="font-hindi text-2xl text-gold-400 sm:text-3xl">
            बर्हापीडं नटवरवपुः कर्णयोः कर्णिकारं
          </p>
          <p className="mx-auto mt-3 max-w-2xl font-display text-lg italic text-cream-100/70">
            “Wearing a peacock-feather crown, with the form of the finest dancer…” — Shrimad Bhagavatam 10.21.5
          </p>
        </div>
      </div>
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-5 text-sm leading-relaxed text-cream-100/70">
            A dedicated house of Shri Krishna shringar, handcrafted by Devastram, trusted by 15,000+ devotees.
          </p>
          <a href="#" className="mt-5 inline-flex items-center gap-2 text-sm text-gold-300">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg> @shyamshringar (demo)
          </a>
        </div>
        <div>
          <p className="font-royal text-xs tracking-[0.3em] text-gold-400">COLLECTIONS</p>
          <ul className="mt-5 space-y-3 text-sm text-cream-100/75">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/shop?c=${c.slug}`} className="hover:text-gold-300">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-royal text-xs tracking-[0.3em] text-gold-400">PROMISE</p>
          <ul className="mt-5 space-y-3 text-sm text-cream-100/75">
            <li>Free shipping above ₹1000</li>
            <li>Dispatch in 2–3 working days</li>
            <li>7-day easy exchange</li>
            <li>Cash on Delivery available</li>
            <li>
              <a className="hover:text-gold-300" href="https://www.devastram.com/policies/refund-policy" target="_blank" rel="noopener">
                Refund &amp; exchange policy
              </a>
            </li>
          </ul>
        </div>
        <div>
          <p className="font-royal text-xs tracking-[0.3em] text-gold-400">DARSHAN DESK</p>
          <ul className="mt-5 space-y-3 text-sm text-cream-100/75">
            <li className="flex gap-2"><Phone className="h-4 w-4 shrink-0 text-gold-400" /> +91 00000 00000</li>
            <li className="flex gap-2"><Mail className="h-4 w-4 shrink-0 text-gold-400" /> support@example.com</li>
            <li className="flex gap-2"><MapPin className="h-4 w-4 shrink-0 text-gold-400" /> XYZ Tower, ABC Marg, Demo City, India 000000</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gold-500/15 py-6 text-center text-xs text-cream-100/50">
        © Shyam Shringar · Concept redesign for Devastram · Radhe Radhe 🙏
      </div>
    </footer>
  );
}

export function WhatsAppFab() {
  return (
    <a
      href="https://wa.me/910000000000?text=Radhe%20Radhe%20%F0%9F%99%8F%20I%20need%20help%20choosing%20a%20poshak"
      target="_blank"
      rel="noopener"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl transition hover:scale-110"
    >
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor">
        <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.7.6.7.2 1.3.2 1.8.1.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8h0c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4c-1-1.6-1.5-3.4-1.5-5.2C2.2 6.6 6.6 2.2 12 2.2c2.6 0 5.1 1 6.9 2.9 1.8 1.8 2.9 4.3 2.9 6.9 0 5.4-4.4 9.8-9.8 9.8z" />
      </svg>
    </a>
  );
}
