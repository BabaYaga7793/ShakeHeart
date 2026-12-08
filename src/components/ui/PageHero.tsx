"use client";

import { WordReveal } from "@/components/ui/Motion";
import { EcgLine } from "@/components/ui/Ecg";
import { HeartShape } from "@/components/ui/Brand";
import { motion } from "motion/react";
import Image from "next/image";

export default function PageHero({ eyebrow, title, accent = [], intro, children, image }: { eyebrow: string; title: string; accent?: string[]; intro?: string; children?: React.ReactNode; image?: string }) {
  return (
    <section className="relative isolate overflow-hidden pb-14 pt-36 md:pb-20 md:pt-48">
      <HeartShape className="pointer-events-none absolute -right-20 -top-10 -z-10 w-[420px] rotate-12 text-cyan/8 md:w-[560px]" />
      <div className="container-x relative">
        {image && (
          <motion.div initial={{ opacity: 0, scale: 0.9, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.3 }} className="pointer-events-none absolute right-[2%] -top-[10%] hidden h-[120%] w-[36%] lg:block">
            <Image src={image} alt="" fill sizes="38vw" priority className="object-contain drop-shadow-[0_30px_40px_rgba(7,51,79,.25)]" />
          </motion.div>
        )}
        <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="eyebrow text-cyan">{eyebrow}</motion.p>
        <WordReveal as="h1" immediate delay={0.1} text={title} accent={accent} className="t-xl mt-5 max-w-[18ch] balance" />
        {intro && (
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5 }} className="mt-6 max-w-2xl text-lg text-navy/70 md:text-xl pretty">
            {intro}
          </motion.p>
        )}
        {children && <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.65 }} className="mt-8 flex flex-wrap gap-3">{children}</motion.div>}
      </div>
      <EcgLine className="absolute inset-x-0 bottom-0 h-14 w-full" beats={[0.78]} width={2} delay={0.5} pulse={false} />
    </section>
  );
}
