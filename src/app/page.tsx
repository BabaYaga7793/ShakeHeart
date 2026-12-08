import Hero from "@/components/home/Hero";
import ProductsShowcase from "@/components/home/ProductsShowcase";
import Bento from "@/components/home/Bento";
import Editorial from "@/components/home/Editorial";
import Journey from "@/components/home/Journey";
import Sectors from "@/components/home/Sectors";
import RegTimeline from "@/components/home/RegTimeline";
import Marquee from "@/components/home/Marquee";
import VideoBlock from "@/components/products/VideoBlock";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <ProductsShowcase />
      <Bento />
      <Editorial />
      <div className="pt-20 md:pt-28"><VideoBlock /></div>
      <Journey />
      <Sectors />
      <RegTimeline />
    </>
  );
}
