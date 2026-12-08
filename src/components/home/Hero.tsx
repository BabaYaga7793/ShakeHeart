"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { ShieldCheck, Timer } from "lucide-react";
import { CallAdvisor } from "@/components/contact/Advisor";
import { eur, formula, fromPrice } from "@/lib/rental";
import Cta from "@/components/ui/Cta";
import { WordReveal } from "@/components/ui/Motion";
import { EcgLine } from "@/components/ui/Ecg";
import { HeartShape, HandShape } from "@/components/ui/Brand";

const ease = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yProduct = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const yBack = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const rx = useTransform(sy, [-1, 1], [4, -4]);
  const ry = useTransform(sx, [-1, 1], [-6, 6]);
  const tx = useTransform(sx, [-1, 1], [-14, 14]);
  const blobX = useTransform(sx, [-1, 1], [18, -18]);

  const onMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width) * 2 - 1);
    my.set(((e.clientY - r.top) / r.height) * 2 - 1);
  };

  return (
    <section ref={ref} onPointerMove={onMove} className="relative isolate overflow-hidden bg-paper pt-[108px] md:pt-[120px]">
      {/* Fond : typographie géante */}
      <motion.div style={{ y: yBack }} aria-hidden className="pointer-events-none absolute inset-x-0 top-[16%] -z-10 select-none whitespace-nowrap text-center font-display text-[18vw] font-extrabold leading-none tracking-[-0.06em] text-transparent [-webkit-text-stroke:1px_rgba(0,151,207,.10)]">
        CHAQUE SECONDE
      </motion.div>

      {/* Fond : formes organiques du logo */}
      <motion.div style={{ x: blobX }} aria-hidden className="pointer-events-none absolute -z-10 right-[-12%] top-[6%] h-[78vh] w-[78vh] max-w-[900px] rounded-full bg-[radial-gradient(circle_at_40%_40%,rgba(0,151,207,.20),rgba(0,151,207,.06)_55%,transparent_70%)]" />
      <HandShape className="pointer-events-none absolute bottom-[4%] right-[-6%] -z-10 w-[70vw] max-w-[1100px] text-cyan/10" />
      <motion.div initial={{ opacity: 0, scale: 0.6, rotate: -20 }} animate={{ opacity: 1, scale: 1, rotate: 14 }} transition={{ duration: 1.6, ease, delay: 0.5 }} className="pointer-events-none absolute right-[4%] top-[58%] -z-10 hidden lg:block">
        <HeartShape className="w-28 text-sun/80" />
      </motion.div>

      <div className="container-x relative grid min-h-[calc(100svh-120px)] grid-cols-1 items-center gap-6 pb-24 lg:grid-cols-12 lg:gap-0 lg:pb-28">
        <div className="relative z-10 lg:col-span-7">
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.1 }} className="eyebrow flex items-center gap-3 text-cyan">
            <span className="relative flex h-2.5 w-2.5"><span className="ping-soft absolute inset-0 rounded-full bg-orange" /><span className="relative h-2.5 w-2.5 rounded-full bg-orange" /></span>
            La sécurité au cœur de chaque lieu.
          </motion.p>
          <WordReveal as="h1" immediate delay={0.25} text={"Protéger des vies.\nÉquiper les lieux."} accent={["vies"]} className="t-hero mt-6 text-navy" />
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease, delay: 0.9 }} className="mt-7 max-w-[34rem] text-lg leading-relaxed text-navy/72 md:text-xl pretty">
            Vente, location, installation, formation et maintenance de défibrillateurs. Une solution complète pour la sécurité de votre établissement.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease, delay: 1.1 }} className="mt-9 flex flex-wrap gap-3">
            <Cta href="/location" variant="primary">Équiper mon établissement</Cta>
            <Cta href="#defibrillateurs" variant="ghost" arrow={false}>Explorer nos défibrillateurs</Cta>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.9, delay: 1.3 }} className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-navy/70">
            <span>Location dès <b className="text-navy">{eur(fromPrice())} HT/mois</b>, tout compris dès <b className="text-navy">{eur(formula("tout-compris").prices["beneheart-c1a"])}</b>. Pour les professionnels.</span>
            <CallAdvisor variant="chip" context="Hero" className="!min-h-10 !py-1" />
          </motion.div>
        </div>

        {/* Produit */}
        <div className="relative mx-auto w-full max-w-[640px] lg:col-span-5 lg:max-w-none lg:-mr-[6%] lg:pl-4" style={{ perspective: 1200 }}>
          <motion.div style={{ y: yProduct }}>
            <motion.div
              initial={reduce ? false : { opacity: 0, scale: 0.86, y: 60, filter: "blur(12px)" }}
              animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 1.4, ease, delay: 0.45 }}
              style={{ rotateX: rx, rotateY: ry, x: tx }}
              className="relative"
            >
              <div aria-hidden className="absolute inset-x-[12%] bottom-[4%] h-[14%] rounded-[50%] bg-navy/25 blur-2xl" />
              <Image src="/img/c1a-c2-duo.webp" alt="Défibrillateurs Mindray : BeneHeart C2 ouvert avec ses électrodes, BeneHeart C1A fermé" width={1368} height={998} priority sizes="(min-width:1024px) 52vw, 100vw" className="relative w-full drop-shadow-[0_40px_60px_rgba(7,51,79,.22)]" />
            </motion.div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9, ease, delay: 1.5 }} className="absolute bottom-[10%] left-[0%] hidden items-center gap-3 rounded-2xl bg-white/85 px-4 py-3 shadow-[0_20px_40px_-20px_rgba(7,51,79,.4)] backdrop-blur sm:flex">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-orange/12 text-orange"><Timer size={18} /></span>
            <span className="text-sm leading-tight"><b className="font-display text-base">&lt; 8 s</b><br /><span className="text-navy/60">avant le premier choc*</span></span>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9, ease, delay: 1.7 }} className="absolute right-[2%] top-[4%] hidden items-center gap-3 rounded-2xl bg-navy px-4 py-3 text-white shadow-xl sm:flex">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/10 text-cyan"><ShieldCheck size={18} /></span>
            <span className="text-sm leading-tight"><b className="font-display text-base">IP55</b><br /><span className="text-white/65">eau et poussière</span></span>
          </motion.div>
        </div>
      </div>

      {/* ECG + invitation au défilement */}
      <div className="relative">
        <EcgLine className="absolute inset-x-0 -top-20 h-16 w-full md:-top-24 md:h-20" beats={[0.14, 0.5, 0.83]} delay={0.8} duration={2.4} width={2.5} />
        <div className="container-x flex items-center justify-between pb-6 text-sm text-navy/65">
          <a href="#defibrillateurs" className="group inline-flex items-center gap-3 font-semibold">
            <span className="relative grid h-11 w-7 justify-center rounded-full border-2 border-navy/25 pt-2">
              <motion.span animate={reduce ? undefined : { y: [0, 10, 0], opacity: [1, 0.2, 1] }} transition={{ duration: 1.8, repeat: Infinity }} className="h-2 w-1 rounded-full bg-orange" />
            </span>
            Découvrir
          </a>
          <span className="hidden md:block">* Gamme Mindray BeneHeart C, hors pose des électrodes.</span>
        </div>
      </div>
    </section>
  );
}
