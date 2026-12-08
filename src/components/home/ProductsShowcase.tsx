"use client";

import ProductFeature from "@/components/products/ProductFeature";
import Cta from "@/components/ui/Cta";
import { Reveal, WordReveal } from "@/components/ui/Motion";
import { products } from "@/lib/products";

export default function ProductsShowcase() {
  return (
    <section id="defibrillateurs" className="relative pt-20 md:pt-32">
      <div className="container-x grid gap-8 md:grid-cols-12 md:items-end">
        <div className="md:col-span-8">
          <p className="eyebrow text-cyan">Nos défibrillateurs</p>
          <WordReveal text={"Deux modèles Mindray.\nUne même exigence."} className="t-xl mt-5 balance" accent={["exigence"]} />
        </div>
        <Reveal className="md:col-span-4">
          <p className="text-lg text-navy/70 pretty">
            Rapides, robustes, pensés pour être utilisés par n&apos;importe quel témoin. Nous vous aidons à choisir celui qui convient à votre lieu.
          </p>
          <div className="mt-6"><Cta href="/defibrillateurs#comparer" variant="ghost">Comparer les deux modèles</Cta></div>
        </Reveal>
      </div>
      <div className="mt-6">
        {products.map((p, i) => (
          <ProductFeature key={p.slug} p={p} index={i} />
        ))}
      </div>
    </section>
  );
}
