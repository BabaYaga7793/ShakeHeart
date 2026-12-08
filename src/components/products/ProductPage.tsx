import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import ProductFeature from "@/components/products/ProductFeature";
import SpecSheet from "@/components/products/SpecSheet";
import Cta from "@/components/ui/Cta";
import { getProduct } from "@/lib/products";
import VideoBlock from "@/components/products/VideoBlock";

export default function ProductPage({ slug, otherSlug }: { slug: string; otherSlug: string }) {
  const p = getProduct(slug)!;
  const other = getProduct(otherSlug)!;
  return (
    <>
      <PageHero eyebrow="Défibrillateur Mindray" title={p.model} accent={[p.model.split(" ")[1]]} intro={p.pitch} image={p.image}>
        <Cta href={`/location?modele=${p.slug}`} variant="primary">Louer ce modèle</Cta>
        <Cta quote={{ product: p.slug, service: "vente" }} variant="ghost" arrow={false}>Acheter : demander un devis</Cta>
      </PageHero>
      <ProductFeature p={p} index={0} detailLink={false} />
      <VideoBlock cta={{ label: "Louer ce modèle", href: `/location?modele=${p.slug}` }} />
      <SpecSheet p={p} />
      <section className="container-x pb-24">
        <Link href={`/defibrillateurs/${other.slug}`} className="group flex flex-col justify-between gap-6 rounded-[32px] bg-navy p-8 text-white transition hover:bg-[#0a3f61] md:flex-row md:items-center md:p-12">
          <div>
            <p className="eyebrow text-cyan">Voir aussi</p>
            <p className="t-lg mt-3">{other.model}</p>
            <p className="mt-2 text-white/70">{other.short}</p>
          </div>
          <span className="font-display text-lg font-semibold text-orange transition group-hover:translate-x-1">Découvrir le {other.model} →</span>
        </Link>
      </section>
    </>
  );
}
