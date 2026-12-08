"use client";

import Image from "next/image";
import PageHero from "@/components/ui/PageHero";
import Cta from "@/components/ui/Cta";
import { Reveal } from "@/components/ui/Motion";
import { site } from "@/lib/site";

const values = [
  { t: "Proximité", d: "Un interlocuteur qui connaît votre lieu, du premier échange au suivi." },
  { t: "Clarté", d: "Des devis lisibles, des obligations expliquées sans jargon, aucune urgence inventée." },
  { t: "Exigence", d: "Des appareils Mindray reconnus, installés là où ils seront trouvés." },
];

export default function AboutView() {
  return (
    <>
      <PageHero eyebrow="À propos" title={"La sécurité au cœur\nde chaque lieu."} accent={["cœur"]} intro={`Spécialiste du matériel cardiaque depuis ${site.since}, SHAKE Heart accompagne les établissements dans l'équipement en défibrillateurs : vente, location, installation, formation et maintenance.`} />

      <section className="container-x grid items-center gap-12 pb-20 md:grid-cols-2 md:pb-28">
        <Reveal className="relative aspect-[4/5] overflow-hidden rounded-[34px] bg-mist">
          <Image src="/img/scene-cabinet-steps.webp" alt="Défibrillateur Mindray dans un boîtier mural avec les étapes Appelez, Massez, Utilisez" fill sizes="(min-width:768px) 45vw, 100vw" className="object-cover" />
        </Reveal>
        <div>
          <Reveal>
            <div className="inline-flex rounded-3xl bg-white p-5 shadow-[0_20px_50px_-30px_rgba(7,51,79,.5)]">
              <Image src="/img/logo-shakeheart.png" alt="Logo SHAKE Heart : une main qui porte un cœur" width={907} height={860} className="h-28 w-auto" />
            </div>
            <h2 className="t-lg mt-8">Une main qui porte un cœur.</h2>
            <p className="mt-5 text-lg text-navy/70 pretty">
              Notre logo dit l&apos;essentiel : protéger, soutenir, être là au bon moment. Un défibrillateur n&apos;a de valeur que s&apos;il est accessible, compris par ceux qui l&apos;entourent et prêt à fonctionner.
            </p>
          </Reveal>
          <div className="mt-10 space-y-4">
            {values.map((v, i) => (
              <Reveal key={v.t} delay={i * 0.08} className="flex gap-5 rounded-3xl bg-white p-5">
                <span className="font-display text-2xl font-bold text-orange">0{i + 1}</span>
                <div><p className="font-display text-lg font-bold">{v.t}</p><p className="mt-1 text-navy/65">{v.d}</p></div>
              </Reveal>
            ))}
          </div>
          <div className="mt-10"><Cta quote variant="primary">Échanger avec un spécialiste</Cta></div>
        </div>
      </section>
    </>
  );
}
