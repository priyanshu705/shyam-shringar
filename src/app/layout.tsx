import type { Metadata } from "next";
import { Cinzel, Cormorant_Garamond, Manrope, Tiro_Devanagari_Hindi } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/lib/store";
import { Footer, Header, WhatsAppFab } from "@/components/Chrome";
import { CartDrawer, QuickView, Toast } from "@/components/Overlays";
import { SmoothScroll } from "@/components/SmoothScroll";
import { CursorGlow, Preloader, ScrollProgress } from "@/components/Premium";

const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--font-cormorant" });
const cinzel = Cinzel({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-cinzel" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });
const tiro = Tiro_Devanagari_Hindi({ subsets: ["devanagari", "latin"], weight: "400", variable: "--font-tiro" });

export const metadata: Metadata = {
  title: { default: "Shyam Shringar · Royal Poshak for Shri Krishna", template: "%s · Shyam Shringar" },
  description:
    "Handcrafted Laddu Gopal & Radhe Krishna poshak, mukut, bansuri and shringar. A dedicated Shri Krishna house by Devastram.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${cinzel.variable} ${manrope.variable} ${tiro.variable}`}>
      <body>
        <StoreProvider>
          <SmoothScroll />
          <Preloader />
          <ScrollProgress />
          <CursorGlow />
          <Header />
          <main>{children}</main>
          <Footer />
          <CartDrawer />
          <QuickView />
          <Toast />
          <WhatsAppFab />
        </StoreProvider>
      </body>
    </html>
  );
}
