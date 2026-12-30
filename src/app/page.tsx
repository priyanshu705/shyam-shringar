import { ShlokaScroll } from "@/components/Premium";
import { CompleteTheLook, CraftStory, FestivalBanner, Hero, Lookbook, Reviews, RoyalEdit, Satsang, ShopByForm, TrustMarquee } from "@/components/Home";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustMarquee />
      <ShopByForm />
      <FestivalBanner />
      <RoyalEdit />
      <CompleteTheLook />
      <CraftStory />
      <ShlokaScroll />
      <Reviews />
      <Lookbook />
      <Satsang />
    </>
  );
}
