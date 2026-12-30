import productsJson from "@/data/products.json";
import reviewsJson from "@/data/reviews.json";

export type CategorySlug =
  | "laddu-gopal"
  | "radhe-krishna"
  | "mukut"
  | "bansuri"
  | "shringar"
  | "combos";

export type Product = {
  handle: string;
  title: string;
  category: CategorySlug;
  fabric: string;
  price: number;
  compareAt: number | null;
  images: string[];
  sizes: string[];
  available: string[];
  description: string;
  tags: string[];
  url: string;
  variants: Record<string, number>;
};

export type Review = { name: string; title: string; body: string; product: string };

export const products = productsJson as unknown as Product[];
export const reviews = reviewsJson as Review[];

export const categories: {
  slug: CategorySlug;
  name: string;
  hindi: string;
  blurb: string;
}[] = [
  { slug: "laddu-gopal", name: "Laddu Gopal Poshak", hindi: "लड्डू गोपाल पोशाक", blurb: "Hand-embroidered royal attire for Bal Gopal" },
  { slug: "radhe-krishna", name: "Radhe Krishna Poshak", hindi: "राधे कृष्ण पोशाक", blurb: "Matching lehenga & dhoti for the Yugal Sarkar" },
  { slug: "mukut", name: "Mukut", hindi: "मुकुट", blurb: "Crowns with peacock plume & stonework" },
  { slug: "bansuri", name: "Bansuri", hindi: "बांसुरी", blurb: "The flute that enchanted Vrindavan" },
  { slug: "shringar", name: "Shringar & Haar", hindi: "श्रृंगार", blurb: "Necklace sets to complete the darshan" },
  { slug: "combos", name: "Combos & Sets", hindi: "संग्रह", blurb: "Curated packs for every day of the week" },
];

export const categoryBySlug = (s: string) => categories.find((c) => c.slug === s);
export const getProduct = (h: string) => products.find((p) => p.handle === h);
export const byCategory = (c: CategorySlug) => products.filter((p) => p.category === c);

/** Shopify CDN images accept a width param, so we request right-sized files. */
export function img(src: string, width = 800) {
  if (!src) return "";
  return src + (src.includes("?") ? "&" : "?") + "width=" + width;
}

export const inr = (n: number) =>
  "₹" + n.toLocaleString("en-IN", { maximumFractionDigits: 0 });

export const discount = (p: Product) =>
  p.compareAt ? Math.round((1 - p.price / p.compareAt) * 100) : 0;

/** Pretty name without repeating "Laddu Gopal Dress" everywhere. */
export function shortTitle(t: string) {
  return t.replace(/^Luxe\s*-\s*/i, "").trim();
}

export function related(p: Product, n = 4) {
  const same = products.filter((x) => x.category === p.category && x.handle !== p.handle);
  // "Complete the look": pair dresses with mukut / bansuri / shringar
  const look: CategorySlug[] =
    p.category === "laddu-gopal" || p.category === "radhe-krishna"
      ? ["mukut", "bansuri", "shringar"]
      : ["laddu-gopal", "radhe-krishna"];
  const completeLook = look.map((c) => products.find((x) => x.category === c)).filter(Boolean) as Product[];
  return { same: same.slice(0, n), completeLook };
}

/** Number sizes ("2 no") used by Laddu Gopal idols. */
export function sizeKey(s: string) {
  const m = s.match(/(\d+)(?:\s*-\s*(\d+))?\s*no/i);
  return m ? Number(m[1]) : null;
}

export const STORE = "https://www.devastram.com";
/** Shopify cart permalink: hands the whole cart to Devastram's real checkout. */
export function checkoutUrl(lines: { product: Product; size: string; qty: number }[]) {
  const parts = lines
    .map((l) => {
      const id = l.product.variants[l.size] ?? Object.values(l.product.variants)[0];
      return id ? `${id}:${l.qty}` : null;
    })
    .filter(Boolean);
  return parts.length ? `${STORE}/cart/${parts.join(",")}` : STORE;
}
