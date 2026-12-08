"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { Check, Plus } from "lucide-react";
import Cta from "@/components/ui/Cta";
import { Reveal } from "@/components/ui/Motion";
import { type Product } from "@/lib/products";
import { eur, formula, fromPrice, setRentalPreset } from "@/lib/rental";

const ease = [0.16, 1, 0.3, 1] as const;

export default function ProductFeature({ p, index, dark = false, detailLink = true }: { p: Product; index: number; dark?: boolean; detailLink?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.45, 1], [0.86, 1, 0.96]);
  const nameX = useTransform(scrollYProgress, [0, 1], index % 2 ? ["8%", "-12%"] : ["-8%", "12%"]);
  const [closed, setClosed] = useState(false);
  const [spot, setSpot] = useState<number | null>(null);
  const reverse = index % 2 === 1;
  const showAlt = Boolean(closed && p.altImage);

  return (
    <div ref={ref} className={`relative overflow-hidden ${dark ? "bg-navy text-white" : ""}`}>
      {/* Nom du modèle, typographie imposante qui glisse au scroll */}
      <motion.p style={{ x: nameX }} aria-hidden className={`pointer-events-none select-none whitespace-nowrap font-display text-[22vw] font-extrabold leading-[0.8] tracking-[-0.07em] md:text-[15vw] ${dark ? "text-white/[.06]" : "text-navy/[.05]"}`}>
        {p.model.replace("BeneHeart ", "")} {p.model.replace("BeneHeart ", "")}
      </motion.p>

      <div className={`container-x relative -mt-[12vw] grid items-center gap-10 pb-20 md:-mt-[8vw] md:pb-28 lg:grid-cols-12 lg:gap-6`}>
        {/* Visuel */}
        <motion.div
          style={{ scale }}
          className={`relative lg:col-span-7 ${reverse ? "lg:order-2" : ""}`}
        >
          <div className={`relative aspect-[1.08] overflow-hidden rounded-[36px] ${dark ? "bg-[radial-gradient(circle_at_50%_45%,#0e4a70,#07334f_70%)]" : "bg-[radial-gradient(circle_at_50%_40%,#ffffff,#e8f2f8_75%)]"}`}>
            <div aria-hidden className="absolute inset-x-[18%] bottom-[10%] h-[10%] rounded-[50%] bg-navy/30 blur-2xl" />
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div key={showAlt ? "alt" : "main"} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.02 }} transition={{ duration: 0.6, ease }} className="absolute inset-[7%]">
                <Image src={showAlt ? p.altImage! : p.image} alt={p.imageAlt} fill sizes="(min-width:1024px) 56vw, 92vw" className="object-contain drop-shadow-[0_30px_40px_rgba(7,51,79,.25)]" />
              </motion.div>
            </AnimatePresence>

            {/* Points interactifs (positions vérifiées sur la photo) */}
            {p.hotspots && !showAlt && (
              <div className="absolute inset-[7%]">
                <div className="relative mx-auto h-full" style={{ aspectRatio: p.imageRatio, maxWidth: "100%" }}>
                  {p.hotspots.map((h, i) => (
                    <div key={i} className="absolute" style={{ left: `${h.x}%`, top: `${h.y}%` }}>
                      <button
                        onClick={() => setSpot(spot === i ? null : i)}
                        onMouseEnter={() => setSpot(i)}
                        onFocus={() => setSpot(i)}
                        aria-label={h.title}
                        aria-expanded={spot === i}
                        className="group relative -ml-4 -mt-4 grid h-8 w-8 place-items-center"
                      >
                        <span className="ping-soft absolute inset-0 rounded-full bg-white/70" />
                        <span className={`relative grid h-7 w-7 place-items-center rounded-full border-2 border-white shadow-lg transition ${spot === i ? "rotate-45 bg-orange" : "bg-navy"}`}>
                          <Plus size={14} className="text-white" />
                        </span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
            <AnimatePresence>
              {p.hotspots && spot !== null && (
                <motion.div
                  key={spot}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.35, ease }}
                  className="absolute inset-x-4 bottom-4 rounded-2xl bg-white/95 p-4 text-navy shadow-xl backdrop-blur sm:inset-x-auto sm:left-6 sm:max-w-xs"
                  role="status"
                >
                  <p className="font-display font-semibold">{p.hotspots[spot].title}</p>
                  <p className="mt-1 text-sm text-navy/70">{p.hotspots[spot].text}</p>
                </motion.div>
              )}
            </AnimatePresence>
            {p.altImage && (
              <div className="absolute right-4 top-4 flex rounded-full bg-white/90 p-1 text-xs font-semibold shadow-sm backdrop-blur" role="group" aria-label="Vue de l'appareil">
                {[["Capot ouvert", false], ["Capot fermé", true]].map(([label, v]) => (
                  <button key={String(label)} onClick={() => { setClosed(v as boolean); setSpot(null); }} aria-pressed={closed === v} className={`min-h-9 rounded-full px-3.5 transition ${closed === v ? "bg-navy text-white" : "text-navy/70 hover:text-navy"}`}>
                    {label as string}
                  </button>
                ))}
              </div>
            )}
          </div>
          {p.imageNote && <p className={`mt-3 text-sm ${dark ? "text-white/70" : "text-navy/65"}`}>{p.imageNote}</p>}
        </motion.div>

        {/* Infos */}
        <div className={`lg:col-span-5 ${reverse ? "lg:order-1 lg:pr-10" : "lg:pl-10"}`}>
          <Reveal>
            <p className="eyebrow text-cyan">{detailLink ? `Mindray · 0${index + 1}` : "Mindray BeneHeart C"}</p>
            <h3 className="t-xl mt-4">{p.model}</h3>
            <p className="t-md mt-3 text-orange">{p.short}</p>
            <p className={`mt-5 text-lg leading-relaxed pretty ${dark ? "text-white/75" : "text-navy/72"}`}>{p.pitch}</p>
          </Reveal>

          <div className="mt-8 grid grid-cols-3 gap-3">
            {p.keyFigures.map((k, i) => (
              <Reveal key={k.label} delay={0.08 * i} className={`rounded-3xl p-4 ${dark ? "bg-white/8" : "bg-white shadow-[0_10px_30px_-20px_rgba(7,51,79,.4)]"}`}>
                <p className="font-display text-3xl font-bold tracking-tight md:text-4xl">
                  {k.value}<span className="text-orange">{k.unit}</span>
                </p>
                <p className={`mt-1 text-[0.8rem] leading-snug ${dark ? "text-white/60" : "text-navy/60"}`}>{k.label}</p>
              </Reveal>
            ))}
          </div>

          <ul className="mt-7 space-y-2.5">
            {p.highlights.map((h, i) => (
              <Reveal as="li" key={h} delay={0.05 * i} y={14} className="flex items-start gap-3">
                <span className="mt-0.5 grid h-6 w-6 flex-none place-items-center rounded-full bg-orange text-white"><Check size={14} strokeWidth={3} /></span>
                <span className={dark ? "text-white/85" : ""}>{h}</span>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={0.1} className={`mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 border-t pt-6 ${dark ? "border-white/12" : "border-navy/10"}`}>
            <div>
              <p className={`text-xs font-semibold uppercase tracking-[0.12em] ${dark ? "text-white/70" : "text-navy/65"}`}>Location</p>
              <p className="font-display text-xl font-bold">dès {eur(fromPrice(p.slug))} <span className="text-base font-semibold opacity-70">HT/mois</span></p>
              <p className={`text-xs ${dark ? "text-white/70" : "text-navy/65"}`}>Tout compris : {eur(formula("tout-compris").prices[p.slug])} HT/mois</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <RentCta slug={p.slug} />
              {detailLink ? (
                <Cta href={`/defibrillateurs/${p.slug}`} variant={dark ? "outline-light" : "ghost"} arrow={false}>Découvrir le {p.model}</Cta>
              ) : (
                <Cta quote={{ product: p.slug, service: "vente" }} variant="ghost" arrow={false}>Acheter : demander un devis</Cta>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}

function RentCta({ slug }: { slug: Product["slug"] }) {
  return (
    <span onClickCapture={() => setRentalPreset({ model: slug })}>
      <Cta href={`/location?modele=${slug}`} variant="primary">Louer ce modèle</Cta>
    </span>
  );
}
