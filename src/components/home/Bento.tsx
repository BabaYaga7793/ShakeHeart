"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, CalendarClock, Hammer, Megaphone, HandHeart, Zap, ShoppingBag, Wrench } from "lucide-react";
import { Reveal, WordReveal } from "@/components/ui/Motion";
import { useQuote } from "@/components/quote/QuoteContext";
import { EcgLine } from "@/components/ui/Ecg";
import { eur, fromPrice } from "@/lib/rental";

const tile = "group relative isolate flex overflow-hidden rounded-[30px] p-6 transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgba(7,51,79,.55)] sm:p-8";

function Arrow({ light = false }: { light?: boolean }) {
  return (
    <span className={`grid h-11 w-11 flex-none place-items-center rounded-full transition duration-500 group-hover:rotate-45 ${light ? "bg-white text-navy" : "bg-navy text-white"}`}>
      <ArrowUpRight size={18} />
    </span>
  );
}

export default function Bento() {
  const { open } = useQuote();
  return (
    <section id="solutions" className="container-x py-20 md:py-32">
      <div className="grid gap-6 md:grid-cols-12 md:items-end">
        <div className="md:col-span-7">
          <p className="eyebrow text-cyan">Nos solutions</p>
          <WordReveal text={"Cinq expertises.\nUn seul interlocuteur."} className="t-xl mt-5 balance" accent={["interlocuteur"]} />
        </div>
        <Reveal className="md:col-span-5">
          <p className="text-lg text-navy/70 pretty">Du choix de l&apos;appareil à son suivi dans le temps, nous restons à vos côtés à chaque étape.</p>
        </Reveal>
      </div>

      <div className="mt-12 grid auto-rows-[minmax(240px,auto)] grid-cols-1 gap-4 md:grid-cols-6 lg:grid-cols-12">
        {/* Vente */}
        <Reveal className="md:col-span-6 lg:col-span-7 lg:row-span-2">
          <Link href="/solutions#vente" className={`${tile} h-full min-h-[420px] flex-col justify-between bg-navy text-white`}>
            <Image src="/img/scene-banner-product.webp" alt="Défibrillateur Mindray ouvert, électrodes prêtes" fill sizes="(min-width:1024px) 55vw, 100vw" className="-z-10 object-cover transition duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105" />
            <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy via-navy/55 to-transparent" />
            <div className="flex items-start justify-between">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-sm font-semibold backdrop-blur"><ShoppingBag size={15} /> 01 · Vente</span>
              <Arrow light />
            </div>
            <div>
              <h3 className="t-lg max-w-[14ch]">Le bon appareil, pas le plus cher.</h3>
              <p className="mt-3 max-w-md text-white/80">BeneHeart C1A ou C2, semi-automatique ou entièrement automatique : on choisit avec vous.</p>
            </div>
          </Link>
        </Reveal>

        {/* Location */}
        <Reveal delay={0.05} className="md:col-span-3 lg:col-span-5">
          <Link href="/location" className={`${tile} h-full flex-col justify-between bg-white`}>
            <div className="flex items-start justify-between">
              <span className="text-sm font-semibold text-navy/65">02 · Location</span>
              <Arrow />
            </div>
            <div className="flex items-end justify-between gap-4">
              <div>
                <h3 className="t-md max-w-[13ch]">Équipé, sans immobiliser votre budget.</h3>
                <p className="mt-2 text-sm font-semibold text-orange">Commande en ligne · dès {eur(fromPrice("beneheart-c1a"))} HT/mois</p>
              </div>
              {/* Pictogramme calendrier animé */}
              <div aria-hidden className="grid flex-none grid-cols-4 gap-1.5 rounded-2xl bg-mist p-3">
                {Array.from({ length: 12 }).map((_, i) => (
                  <motion.span key={i} className="h-3.5 w-3.5 rounded-[5px] bg-navy/15" whileInView={{ backgroundColor: i < 9 ? "#0097CF" : "rgba(7,51,79,.15)" }} viewport={{ once: true }} transition={{ delay: 0.3 + i * 0.06 }} />
                ))}
                <CalendarClock size={18} className="col-span-4 mt-1 text-navy transition duration-500 group-hover:-rotate-12" />
              </div>
            </div>
          </Link>
        </Reveal>

        {/* Formation */}
        <Reveal delay={0.1} className="md:col-span-3 lg:col-span-5">
          <Link href="/solutions#formation" className={`${tile} h-full flex-col justify-between bg-orange text-white`}>
            <div className="flex items-start justify-between">
              <span className="text-sm font-semibold text-white/80">04 · Formation</span>
              <Arrow light />
            </div>
            <div>
              <h3 className="t-md">Des équipes prêtes à agir.</h3>
              <ol className="mt-4 flex flex-wrap gap-2 text-sm font-semibold">
                {[{ t: "Alerter", I: Megaphone }, { t: "Masser", I: HandHeart }, { t: "Défibriller", I: Zap }].map(({ t, I }, i) => (
                  <li key={t} className="inline-flex items-center gap-2 rounded-full bg-white/18 px-3 py-2 transition duration-500 group-hover:bg-white group-hover:text-orange" style={{ transitionDelay: `${i * 80}ms` }}>
                    <I size={15} /> {t}
                  </li>
                ))}
              </ol>
            </div>
          </Link>
        </Reveal>

        {/* Installation */}
        <Reveal className="md:col-span-6 lg:col-span-5 lg:row-span-2">
          <Link href="/solutions#installation" className={`${tile} h-full min-h-[460px] flex-col justify-end bg-navy text-white`}>
            <Image src="/img/scene-cabinet-wood.webp" alt="Défibrillateur installé dans un boîtier mural signalé" fill sizes="(min-width:1024px) 40vw, 100vw" className="-z-10 object-cover object-[50%_30%] transition duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105" />
            <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy/95 via-navy/20 to-transparent" />
            <span className="absolute left-6 top-6 inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-sm font-semibold text-navy sm:left-8 sm:top-8"><Hammer size={15} /> 03 · Installation</span>
            <div className="flex items-end justify-between gap-4">
              <div>
                <h3 className="t-md max-w-[14ch]">Visible, accessible, au bon endroit.</h3>
                <p className="mt-2 text-white/75">Boîtier, signalétique, déclaration Géo&apos;DAE.</p>
              </div>
              <Arrow light />
            </div>
          </Link>
        </Reveal>

        {/* Maintenance */}
        <Reveal delay={0.05} className="md:col-span-6 lg:col-span-7">
          <Link href="/solutions#maintenance" className={`${tile} h-full items-center gap-6 bg-mist`}>
            <div className="relative grid h-32 w-32 flex-none place-items-center">
              <svg viewBox="0 0 120 120" className="absolute inset-0 -rotate-90" aria-hidden>
                <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(7,51,79,.1)" strokeWidth="8" />
                <motion.circle cx="60" cy="60" r="52" fill="none" stroke="#0097CF" strokeWidth="8" strokeLinecap="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 0.82 }} viewport={{ once: true }} transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1], delay: 0.2 }} />
              </svg>
              <Wrench size={30} className="text-navy transition duration-500 group-hover:rotate-[-30deg]" />
            </div>
            <div className="flex-1">
              <span className="text-sm font-semibold text-navy/65">05 · Maintenance</span>
              <h3 className="t-md mt-2">Un appareil prêt le jour où il le faut.</h3>
              <p className="mt-2 text-navy/65">Électrodes, batterie, vérifications : nous suivons les échéances pour vous.</p>
            </div>
            <span className="hidden sm:block"><Arrow /></span>
          </Link>
        </Reveal>

        {/* Tuile conversion */}
        <Reveal delay={0.1} className="md:col-span-6 lg:col-span-7">
          <button onClick={() => open()} className={`${tile} h-full w-full flex-col justify-between bg-white text-left`}>
            <EcgLine className="absolute inset-x-0 top-1/2 -z-10 h-16 w-full -translate-y-1/2 opacity-25" beats={[0.6]} stroke="#0097CF" width={2} inView pulse={false} />
            <span className="text-sm font-semibold text-navy/65">Votre projet</span>
            <div className="flex items-end justify-between gap-4">
              <p className="t-md max-w-[20ch]">Un besoin précis ? Échangez avec un spécialiste.</p>
              <span className="grid h-11 w-11 flex-none place-items-center rounded-full bg-orange text-white transition duration-500 group-hover:rotate-45"><ArrowUpRight size={18} /></span>
            </div>
          </button>
        </Reveal>
      </div>
    </section>
  );
}
