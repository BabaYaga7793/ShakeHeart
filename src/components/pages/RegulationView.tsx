"use client";

import { ExternalLink, MapPin, Signpost, Wrench, Info } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Cta from "@/components/ui/Cta";
import { Reveal } from "@/components/ui/Motion";
import RegTimeline from "@/components/home/RegTimeline";
import { legalSources } from "@/lib/content";

const cat5 = [
  "Structures d'accueil pour personnes âgées ou handicapées",
  "Établissements de santé et centres de santé",
  "Établissements clos et couverts accueillant une activité sportive",
  "Établissements de danse et salles de jeux (ajout du décret de 2025)",
  "Gares routières ou ferroviaires, aéroports",
  "Hôtels-restaurants d'altitude, refuges de montagne gardés",
];

const duties = [
  { I: Wrench, t: "Maintenance", d: "Le propriétaire du défibrillateur veille à la maintenance de l'appareil et de ses accessoires (électrodes, batterie)." },
  { I: Signpost, t: "Signalétique", d: "L'appareil doit être visible et facile d'accès. Une signalétique encadrée par l'arrêté du 29 octobre 2019 permet à tout témoin de s'orienter." },
  { I: MapPin, t: "Déclaration Géo'DAE", d: "Les informations de localisation et d'accessibilité de l'appareil sont déclarées dans la base nationale Géo'DAE." },
];

export default function RegulationView() {
  return (
    <>
      <PageHero eyebrow="Réglementation" title={"Vos obligations,\nclairement."} accent={["clairement"]} intro="Depuis la loi du 28 juin 2018 et le décret du 19 décembre 2018, de nombreux établissements recevant du public doivent détenir un défibrillateur automatisé externe.">
        <Cta quote={{ service: "installation" }} variant="primary">Vérifier mes obligations avec un spécialiste</Cta>
      </PageHero>

      <RegTimeline withCta={false} />

      <section className="container-x grid gap-10 pb-20 md:grid-cols-12">
        <Reveal className="md:col-span-5">
          <p className="eyebrow text-cyan">ERP de catégorie 5</p>
          <h2 className="t-lg mt-4">Les lieux concernés.</h2>
          <p className="mt-4 text-navy/70 pretty">
            Depuis le décret n° 2025-1167 du 5 décembre 2025, l&apos;obligation s&apos;applique à ces établissements de 5e catégorie lorsqu&apos;ils sont implantés pour plus de trois mois et accueillent un nombre minimal de personnes fixé par arrêté.
          </p>
          <p className="mt-4 flex gap-2 rounded-2xl bg-orange/10 p-4 text-sm text-navy/80">
            <Info size={18} className="mt-0.5 flex-none text-orange" />
            Le seuil de fréquentation dépend d&apos;un arrêté ministériel : vérifiez sa parution sur Légifrance avant toute conclusion.
          </p>
        </Reveal>
        <ul className="grid gap-3 md:col-span-7">
          {cat5.map((c, i) => (
            <Reveal as="li" key={c} delay={i * 0.05} className="flex items-center gap-4 rounded-2xl bg-white p-5">
              <span className="font-display text-sm font-bold text-orange">0{i + 1}</span>
              <span className="font-semibold">{c}</span>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="bg-navy py-20 text-white md:py-28">
        <div className="container-x">
          <p className="eyebrow text-orange">Une fois équipé</p>
          <h2 className="t-lg mt-4 max-w-[20ch]">Trois obligations à ne pas oublier.</h2>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {duties.map(({ I, t, d }, i) => (
              <Reveal key={t} delay={i * 0.08} className="rounded-[28px] bg-white/[.06] p-7">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10 text-cyan"><I size={22} /></span>
                <h3 className="t-md mt-6">{t}</h3>
                <p className="mt-3 text-white/70 pretty">{d}</p>
              </Reveal>
            ))}
          </div>
          <div className="mt-10"><Cta quote={{ service: "maintenance" }} variant="light">Faire entretenir mon défibrillateur</Cta></div>
        </div>
      </section>

      <section className="container-x py-20">
        <h2 className="t-md">Sources officielles</h2>
        <ul className="mt-6 grid gap-3 md:grid-cols-2">
          {Object.values(legalSources).map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noreferrer" className="group flex items-center justify-between gap-4 rounded-2xl border border-navy/10 bg-white p-5 font-semibold transition hover:border-cyan">
                {s.label} <ExternalLink size={16} className="flex-none text-cyan transition group-hover:translate-x-0.5" />
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-3xl text-sm text-navy/65">
          Ces informations sont générales et ne constituent pas un conseil juridique. Votre obligation dépend du classement ERP de votre établissement (type et catégorie), indiqué par votre commission de sécurité.
        </p>
      </section>
    </>
  );
}
