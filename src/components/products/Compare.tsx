"use client";

import Image from "next/image";
import { Check, Minus } from "lucide-react";
import Cta from "@/components/ui/Cta";
import { Reveal, WordReveal } from "@/components/ui/Motion";
import { products, productSources } from "@/lib/products";
import { eur, fromPrice } from "@/lib/rental";

const rows: { label: string; c1a: string | boolean; c2: string | boolean }[] = [
  { label: "Versions", c1a: "Semi-automatique ou entièrement automatique", c2: "Semi-automatique ou entièrement automatique" },
  { label: "Couleur du capot", c1a: "Orange", c2: "Gris fumé" },
  { label: "Écran couleur 7\"", c1a: false, c2: true },
  { label: "Guidage vocal", c1a: true, c2: true },
  { label: "Guidage visuel animé", c1a: false, c2: true },
  { label: "Électrodes adulte/enfant préconnectées", c1a: true, c2: true },
  { label: "Premier choc", c1a: "< 8 s", c2: "< 8 s" },
  { label: "Énergie maximale", c1a: "360 J", c2: "360 J" },
  { label: "Protection", c1a: "IP55, chute 1,5 m", c2: "IP55, chute 1,5 m" },
  { label: "Poids (batterie comprise)", c1a: "2,0 kg", c2: "2,3 kg" },
  { label: "Langues", c1a: "Jusqu'à 3", c2: "Jusqu'à 3" },
];

const Cell = ({ v }: { v: string | boolean }) =>
  typeof v === "boolean" ? (
    v ? <span className="inline-grid h-7 w-7 place-items-center rounded-full bg-orange text-white"><Check size={15} strokeWidth={3} /><span className="sr-only">Oui</span></span>
      : <span className="inline-grid h-7 w-7 place-items-center rounded-full bg-navy/8 text-navy/40"><Minus size={15} /><span className="sr-only">Non</span></span>
  ) : <span className="font-semibold">{v}</span>;

export default function Compare() {
  const [a, b] = products;
  return (
    <section id="comparer" className="container-x py-20 md:py-28">
      <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="eyebrow text-cyan">Comparer les deux modèles</p>
          <WordReveal text="Même cœur. Deux façons de guider." className="t-lg mt-4 max-w-[18ch] balance" accent={["guider"]} />
        </div>
        <Reveal><p className="max-w-sm text-navy/65">La même base technique Mindray. La différence se joue sur l&apos;écran et le guidage visuel.</p></Reveal>
      </div>

      <Reveal className="mt-12 overflow-hidden rounded-[32px] border border-navy/10 bg-white">
        <div className="grid grid-cols-[1.1fr_1fr_1fr] border-b border-navy/10 sm:grid-cols-[1.4fr_1fr_1fr]">
          <div className="p-4 sm:p-6" />
          {[a, b].map((p) => (
            <div key={p.slug} className="border-l border-navy/10 p-4 text-center sm:p-6">
              <Image src={p.thumb} alt="" width={160} height={160} className="mx-auto h-16 w-auto object-contain sm:h-24" />
              <p className="mt-3 font-display text-base font-bold sm:text-xl">{p.model}</p>
              <p className="mt-1 text-xs text-navy/65 sm:text-sm">Location dès {eur(fromPrice(p.slug))} HT/mois</p>
            </div>
          ))}
        </div>
        <table className="w-full text-left text-[0.86rem] sm:text-[0.95rem]">
          <caption className="sr-only">Comparaison BeneHeart C1A et BeneHeart C2</caption>
          <thead className="sr-only"><tr><th>Caractéristique</th><th>{a.model}</th><th>{b.model}</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label} className="grid grid-cols-[1.1fr_1fr_1fr] border-b border-navy/8 last:border-0 sm:grid-cols-[1.4fr_1fr_1fr]">
                <th scope="row" className="p-4 font-medium text-navy/70 sm:px-6">{r.label}</th>
                <td className="border-l border-navy/8 p-4 text-center sm:px-6"><Cell v={r.c1a} /></td>
                <td className="border-l border-navy/8 p-4 text-center sm:px-6"><Cell v={r.c2} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Reveal>

      <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <p className="text-xs text-navy/65">
          Sources :{" "}
          {productSources.map((s, i) => (
            <span key={s.url}>{i > 0 && " · "}<a href={s.url} target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-cyan">{s.label}</a></span>
          ))}
        </p>
        <Cta quote={{ service: "vente" }} variant="primary">Recevoir mon devis personnalisé</Cta>
      </div>
    </section>
  );
}
