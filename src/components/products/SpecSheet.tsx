"use client";

import { Reveal } from "@/components/ui/Motion";
import Cta from "@/components/ui/Cta";
import { productSources, type Product } from "@/lib/products";

export default function SpecSheet({ p }: { p: Product }) {
  return (
    <section className="container-x pb-20 md:pb-28">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <p className="eyebrow text-cyan">Fiche technique</p>
            <h2 className="t-lg mt-4">Caractéristiques vérifiées.</h2>
            <p className="mt-4 text-navy/65 pretty">Relevées sur la documentation du fabricant. Les options (langues, connectivité) dépendent de la configuration commandée.</p>
            <p className="mt-6 text-sm font-bold text-navy/60">Idéal pour</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {p.idealFor.map((x) => <span key={x} className="rounded-full bg-mist px-3 py-1.5 text-sm font-semibold">{x}</span>)}
            </div>
            <div className="mt-8"><Cta href="/defibrillateurs#comparer" variant="ghost">Comparer les deux modèles</Cta></div>
          </div>
        </div>
        <dl className="divide-y divide-navy/10 overflow-hidden rounded-[30px] border border-navy/10 bg-white lg:col-span-8">
          {p.specs.map((s, i) => (
            <Reveal key={s.label} delay={Math.min(i * 0.03, 0.3)} y={12} className="grid gap-1 px-6 py-4 sm:grid-cols-[14rem_1fr] sm:gap-6 sm:px-8">
              <dt className="text-sm font-semibold text-navy/65">{s.label}</dt>
              <dd className="font-semibold">{s.value}</dd>
            </Reveal>
          ))}
          <div className="px-6 py-4 text-xs text-navy/65 sm:px-8">
            Sources :{" "}
            {productSources.map((s, i) => <span key={s.url}>{i > 0 && " · "}<a className="underline hover:text-cyan" href={s.url} target="_blank" rel="noreferrer">{s.label}</a></span>)}
          </div>
        </dl>
      </div>
    </section>
  );
}
