import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import ProductFeature from "@/components/products/ProductFeature";
import Compare from "@/components/products/Compare";
import VideoBlock from "@/components/products/VideoBlock";
import Cta from "@/components/ui/Cta";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  alternates: { canonical: "/defibrillateurs" },
  title: "Défibrillateurs Mindray BeneHeart C1A et C2",
  description: "Comparez les défibrillateurs Mindray BeneHeart C1A et BeneHeart C2 : caractéristiques vérifiées, versions semi-automatique et entièrement automatique, devis personnalisé.",
};

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Défibrillateurs" title={"Trouvez le défibrillateur\nqui vous ressemble."} accent={["ressemble"]} intro="Deux modèles de la gamme Mindray BeneHeart C, chacun en version semi-automatique ou entièrement automatique.">
        <Cta href="#comparer" variant="dark">Comparer les modèles</Cta>
        <Cta quote={{ service: "location" }} variant="ghost" arrow={false}>Découvrir les solutions de location</Cta>
      </PageHero>
      {products.map((p, i) => (
        <ProductFeature key={p.slug} p={p} index={i} />
      ))}
      <VideoBlock />
      <Compare />
    </>
  );
}
