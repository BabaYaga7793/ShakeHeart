"use client";

import { motion } from "motion/react";
import Cta from "@/components/ui/Cta";
import { Reveal, WordReveal } from "@/components/ui/Motion";
import { legalSources } from "@/lib/content";

export const milestones = [
  { y: "2020", t: "ERP de catégories 1 à 3", d: "Plus de 300 personnes accueillies." },
  { y: "2021", t: "ERP de catégorie 4", d: "Jusqu'à 300 personnes, au-dessus du seuil de la 5e catégorie." },
  { y: "2022", t: "Certains ERP de catégorie 5", d: "Accueil de personnes âgées ou handicapées, établissements de santé, établissements sportifs clos et couverts, gares, refuges gardés…" },
  { y: "2025", t: "Liste élargie", d: "Le décret du 5 décembre 2025 ajoute notamment les salles de danse et de jeux, sous conditions de durée et de fréquentation." },
];

export default function RegTimeline({ withCta = true }: { withCta?: boolean }) {
  return (
    <section className="container-x py-20 md:py-28">
      <div className="grid gap-6 md:grid-cols-12 md:items-end">
        <div className="md:col-span-7">
          <p className="eyebrow text-cyan">Réglementation</p>
          <WordReveal text="Êtes-vous concerné ?" className="t-xl mt-5" accent={["concerné"]} />
        </div>
        <Reveal className="md:col-span-5">
          <p className="text-lg text-navy/70 pretty">L&apos;obligation d&apos;équiper les établissements recevant du public (ERP) s&apos;est mise en place par étapes.</p>
        </Reveal>
      </div>

      <ol className="relative mt-14 grid gap-4 md:grid-cols-4">
        <motion.span aria-hidden className="absolute left-0 right-0 top-[38px] hidden h-[2px] origin-left bg-gradient-to-r from-cyan via-cyan to-orange md:block" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }} />
        {milestones.map((m, i) => (
          <Reveal as="li" key={m.y} delay={0.12 * i} className="relative rounded-[26px] bg-white p-6 pt-5 shadow-[0_14px_40px_-28px_rgba(7,51,79,.5)]">
            <span className={`relative z-10 inline-flex h-9 items-center rounded-full px-4 font-display text-sm font-bold text-white ${i === 3 ? "bg-orange" : "bg-navy"}`}>{m.y}</span>
            <p className="mt-5 font-display text-lg font-bold leading-snug">{m.t}</p>
            <p className="mt-2 text-[0.92rem] text-navy/65 pretty">{m.d}</p>
          </Reveal>
        ))}
      </ol>

      <div className="mt-8 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <p className="max-w-2xl text-xs text-navy/65">
          Sources : <a className="underline hover:text-cyan" href={legalSources.decret2018.url} target="_blank" rel="noreferrer">{legalSources.decret2018.label}</a> ·{" "}
          <a className="underline hover:text-cyan" href={legalSources.decret2025.url} target="_blank" rel="noreferrer">{legalSources.decret2025.label}</a> ·{" "}
          <a className="underline hover:text-cyan" href={legalSources.ansm.url} target="_blank" rel="noreferrer">{legalSources.ansm.label}</a>. Informations générales, à confirmer selon le classement ERP de votre établissement.
        </p>
        {withCta && <Cta href="/reglementation" variant="dark">Vérifier mes obligations</Cta>}
      </div>
    </section>
  );
}
