import type { Metadata } from "next";
import Link from "next/link";
import { byCategory, img } from "@/lib/catalog";
import { Divider, Mandala, PeacockFeather, SectionTitle } from "@/components/motifs";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = { title: "Our story" };

export default function AboutPage() {
  const rk = byCategory("radhe-krishna");
  const lg = byCategory("laddu-gopal");
  return (
    <>
      <section className="paisley-bg grain relative overflow-hidden bg-peacock-950 py-28 text-center text-cream-50">
        <Mandala className="absolute left-1/2 top-1/2 h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2 animate-spin-slow text-gold-500/15" />
        <PeacockFeather className="absolute left-10 top-10 hidden h-72 w-24 animate-float opacity-60 md:block" />
        <div className="relative mx-auto max-w-3xl px-5">
          <p className="font-hindi text-2xl text-gold-400">हमारी कथा</p>
          <h1 className="mt-3 font-display text-5xl leading-tight sm:text-7xl">
            Born from a mother&apos;s <span className="gold-text italic">devotion</span>
          </h1>
          <p className="mt-6 text-lg text-cream-100/75">
            Shyam Shringar is the Shri Krishna house of Devastram, the deity-wear label trusted by more than 15,000 families across India.
          </p>
          <Divider className="mt-8" />
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-16 px-5 py-24 lg:grid-cols-2">
        <Reveal>
          <p className="font-royal text-xs tracking-[0.35em] text-peacock-600">THE FOUNDER</p>
          <h2 className="mt-3 font-display text-5xl text-peacock-900">Priyansha Mittal</h2>
          <div className="mt-6 space-y-4 leading-relaxed text-ink/75">
            <p>
              Devastram began in the middle of motherhood. After the arrival of her twins, Priyansha wanted to build something of her own,
              close to her children and deeply tied to her faith.
            </p>
            <p>
              With a background in marketing and a love for spirituality and tradition, she started crafting premium, handcrafted dresses for
              deities from her home. That small venture grew into Devastram, a brand devoted to bringing divine grace and prosperity into
              every home.
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.15} className="relative h-[520px]">
          <div className="absolute left-0 top-0 h-[85%] w-[62%] overflow-hidden rounded-t-[999px] rounded-b-3xl border border-gold-500/40 p-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img(rk[0].images[0], 800)} alt="" className="h-full w-full rounded-t-[999px] rounded-b-2xl object-cover" />
          </div>
          <div className="absolute bottom-0 right-0 h-[60%] w-[48%] overflow-hidden rounded-3xl border-4 border-cream-50 shadow-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img(lg[0].images[1] ?? lg[0].images[0], 600)} alt="" className="h-full w-full object-cover" />
          </div>
        </Reveal>
      </section>

      <section className="bg-cream-100 py-24">
        <div className="mx-auto max-w-5xl px-5">
          <SectionTitle hindi="हमारा संकल्प" eyebrow="Vision & mission" title="Sacred offerings, not just garments" />
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {[
              [
                "Our vision",
                "To become India's largest and most trusted brand for premium deity dresses and matching mandir sets that deepen the spiritual connection in every home.",
              ],
              [
                "Our mission",
                "To craft every piece by hand with love, authenticity and premium craftsmanship, so your deity is adorned in the finest attire. When Thakurji is beautifully adorned, blessings flow.",
              ],
            ].map(([a, b], i) => (
              <Reveal key={a} delay={i * 0.1}>
                <div className="h-full rounded-3xl border border-gold-500/30 bg-cream-50 p-8">
                  <p className="font-display text-3xl text-peacock-900">{a}</p>
                  <p className="mt-4 leading-relaxed text-ink/70">{b}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-14 grid grid-cols-3 gap-6 text-center">
            {[
              ["15,000+", "devotees served"],
              ["500+", "unique designs"],
              ["3×", "quality checks"],
            ].map(([a, b]) => (
              <div key={b}>
                <p className="font-display text-5xl text-gold-600">{a}</p>
                <p className="mt-1 text-sm text-ink/60">{b}</p>
              </div>
            ))}
          </div>
          <div className="mt-14 text-center">
            <Link href="/shop" className="btn-gold inline-block rounded-full px-10 py-4 text-sm font-bold tracking-[0.2em]">
              SHOP THE KRISHNA COLLECTION
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
