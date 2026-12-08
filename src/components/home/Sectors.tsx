"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Building2, Dumbbell, GraduationCap, HeartHandshake, Landmark, Music2, Scale, ExternalLink, Check } from "lucide-react";
import Cta from "@/components/ui/Cta";
import { WordReveal } from "@/components/ui/Motion";
import { sectors, services } from "@/lib/content";
import { getProduct } from "@/lib/products";

const icons: Record<string, React.ElementType> = {
  entreprises: Building2, collectivites: Landmark, scolaire: GraduationCap, sport: Dumbbell, "danse-jeux": Music2, "ehpad-esat": HeartHandshake,
};
const ease = [0.16, 1, 0.3, 1] as const;

export default function Sectors() {
  const [k, setK] = useState(sectors[0].key);
  const s = sectors.find((x) => x.key === k)!;
  const product = getProduct(s.product)!;

  const onKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft" && e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const n = (i + (e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1) + sectors.length) % sectors.length;
    setK(sectors[n].key);
    document.getElementById(`tab-${sectors[n].key}`)?.focus();
  };

  return (
    <section id="secteurs" className="relative overflow-hidden bg-mist/70 py-20 md:py-32">
      <div className="container-x">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="eyebrow text-cyan">Votre établissement</p>
            <WordReveal text={"Chaque lieu a ses risques.\nEt ses obligations."} className="t-xl mt-5 balance" accent={["obligations"]} />
          </div>
          <p className="text-lg text-navy/70 md:col-span-4 pretty">Choisissez votre secteur : nous vous montrons ce qui compte vraiment pour vous.</p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[320px_1fr] lg:gap-10">
          {/* Sélecteur */}
          <div role="tablist" aria-label="Type d'établissement" aria-orientation="vertical" className="snap-x-row -mx-[max(20px,4vw)] flex gap-2 px-[max(20px,4vw)] lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0">
            {sectors.map((x, i) => {
              const I = icons[x.key];
              const active = x.key === k;
              return (
                <button
                  key={x.key}
                  id={`tab-${x.key}`}
                  role="tab"
                  aria-selected={active}
                  aria-controls="secteur-panel"
                  tabIndex={active ? 0 : -1}
                  onClick={() => setK(x.key)}
                  onKeyDown={(e) => onKey(e, i)}
                  className={`relative flex min-h-14 flex-none items-center gap-3 rounded-2xl px-4 py-3 text-left font-display font-semibold transition lg:min-h-16 ${active ? "text-white" : "bg-white/70 text-navy hover:bg-white"}`}
                >
                  {active && <motion.span layoutId="sector-pill" className="absolute inset-0 rounded-2xl bg-navy" transition={{ type: "spring", stiffness: 380, damping: 34 }} />}
                  <span className={`relative grid h-9 w-9 flex-none place-items-center rounded-xl ${active ? "bg-orange text-white" : "bg-mist text-cyan"}`}><I size={18} /></span>
                  <span className="relative whitespace-nowrap lg:whitespace-normal">{x.label}</span>
                </button>
              );
            })}
          </div>

          {/* Panneau */}
          <div id="secteur-panel" role="tabpanel" aria-labelledby={`tab-${k}`} className="relative min-h-[640px] overflow-hidden rounded-[34px] bg-white lg:min-h-[600px]">
            <AnimatePresence mode="wait">
              <motion.div key={k} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="grid h-full md:grid-cols-[1fr_0.9fr]">
                <div className="flex flex-col p-6 sm:p-10">
                  <motion.p initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6, ease }} className="t-lg balance">{s.question}</motion.p>
                  <motion.p initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6, ease, delay: 0.06 }} className="mt-4 text-navy/72 pretty">{s.intro}</motion.p>

                  <div className="mt-7 grid gap-6 sm:grid-cols-2">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.14em] text-navy/65">Vos besoins</p>
                      <ul className="mt-3 space-y-2">
                        {s.needs.map((n, i) => (
                          <motion.li key={n} initial={{ x: -10, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.12 + i * 0.06, ease }} className="flex gap-2.5 text-[0.95rem]">
                            <Check size={17} className="mt-0.5 flex-none text-orange" strokeWidth={3} />{n}
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.14em] text-navy/65">Prestations utiles</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {s.services.map((sv, i) => (
                          <motion.span key={sv} initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.15 + i * 0.05, ease }} className="rounded-full bg-mist px-3 py-1.5 text-sm font-semibold">
                            {services.find((x) => x.key === sv)?.title}
                          </motion.span>
                        ))}
                      </div>
                      <p className="mt-4 text-sm text-navy/60">Modèle souvent conseillé : <b className="text-navy">{product.model}</b></p>
                    </div>
                  </div>

                  <motion.div initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.25, ease }} className="mt-7 rounded-2xl border border-cyan/25 bg-cyan/[.06] p-4">
                    <p className="flex items-center gap-2 text-sm font-bold text-cyan"><Scale size={16} /> Ce que dit la réglementation</p>
                    <p className="mt-2 text-[0.92rem] text-navy/80 pretty">{s.rule}</p>
                    <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs">
                      {s.sources.map((src) => (
                        <a key={src.url} href={src.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-semibold text-navy/60 underline-offset-2 hover:text-cyan hover:underline">
                          {src.label} <ExternalLink size={11} />
                        </a>
                      ))}
                    </p>
                  </motion.div>

                  <div className="mt-auto pt-7">
                    <Cta quote={{ sector: s.key }} variant="primary">{s.cta}</Cta>
                  </div>
                </div>
                <div className="relative hidden min-h-[300px] overflow-hidden md:block">
                  <motion.div initial={{ scale: 1.12, clipPath: "inset(0 0 0 100%)" }} animate={{ scale: 1, clipPath: "inset(0 0 0 0%)" }} transition={{ duration: 0.9, ease }} className="absolute inset-0">
                    <Image src={s.image} alt="" fill sizes="40vw" className="object-cover" />
                  </motion.div>
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-navy/60 to-transparent" />
                  <p className="absolute bottom-6 left-6 right-6 font-display text-2xl font-bold leading-tight text-white">{s.label}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
