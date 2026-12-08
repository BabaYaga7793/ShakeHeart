"use client";

import { useEffect, useRef } from "react";
import Cta from "@/components/ui/Cta";
import { ecgPath } from "@/components/ui/Ecg";
import { HeartShape } from "@/components/ui/Brand";

const lines = ["Préparer les lieux.", "Sensibiliser les équipes.", "Rendre les équipements accessibles."];

export default function Editorial() {
  const root = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const path = useRef<SVGPathElement>(null);

  useEffect(() => {
    let ctx: { revert: () => void } | undefined;
    let cancelled = false;
    (async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (cancelled || !root.current) return;
      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const len = path.current!.getTotalLength();
        gsap.set(path.current, { strokeDasharray: len, strokeDashoffset: len });
        gsap.fromTo(panel.current, { clipPath: "inset(6% 5% 0% 5% round 48px)" }, {
          clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none",
          scrollTrigger: { trigger: root.current, start: "top 85%", end: "top 15%", scrub: true },
        });
        gsap.to(path.current, {
          strokeDashoffset: 0, ease: "none",
          scrollTrigger: { trigger: root.current, start: "top 55%", end: "center 35%", scrub: 0.6 },
        });
        gsap.from(".ed-title .mask-line > span", {
          yPercent: 110, stagger: 0.08, duration: 1.1, ease: "expo.out",
          scrollTrigger: { trigger: ".ed-title", start: "top 80%" },
        });
        gsap.utils.toArray<HTMLElement>(".ed-line", root.current).forEach((el) => {
          gsap.fromTo(el, { opacity: 0.12 }, { opacity: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 80%", end: "top 55%", scrub: true } });
        });
      }, root.current);
      ctx = mm;
    })();
    return () => { cancelled = true; ctx?.revert(); };
  }, []);

  const d = ecgPath(1600, 220, [0.22, 0.5, 0.78], 1);

  return (
    <section ref={root} className="relative">
      <div ref={panel} className="relative isolate overflow-hidden bg-navy text-white grain" style={{ clipPath: "inset(0 0 0 0)" }}>
        <HeartShape className="pointer-events-none absolute -left-32 top-24 -z-10 w-[560px] -rotate-12 text-cyan/10" />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_20%,rgba(0,151,207,.28),transparent_55%)]" />
        <div className="container-x pb-24 pt-28 md:pb-36 md:pt-40">
          <p className="eyebrow text-orange">Notre conviction</p>
          <h2 className="ed-title t-mega mt-6 balance" aria-label="Chaque seconde compte.">
            <span className="mask-line" aria-hidden><span className="inline-block">Chaque seconde</span></span>
            <span className="mask-line" aria-hidden><span className="inline-block text-orange">compte.</span></span>
          </h2>
        </div>
        <svg viewBox="0 0 1600 220" preserveAspectRatio="none" className="h-28 w-full md:h-44" aria-hidden fill="none">
          <path d={ecgPath(1600, 220, [], 1)} stroke="rgba(255,255,255,.08)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          <path ref={path} d={d} stroke="#FF8626" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="container-x grid gap-12 pb-28 pt-16 md:grid-cols-12 md:pb-40 md:pt-24">
          <div className="space-y-3 md:col-span-8">
            {lines.map((l) => (
              <p key={l} className="ed-line t-lg">{l}</p>
            ))}
          </div>
          <div className="flex flex-col justify-end gap-6 md:col-span-4">
            <p className="text-lg text-white/70 pretty">
              Un défibrillateur n&apos;est utile que s&apos;il est trouvé, compris et prêt à fonctionner. C&apos;est tout le sens de notre accompagnement.
            </p>
            <div><Cta href="/solutions" variant="light">Découvrir notre accompagnement</Cta></div>
          </div>
        </div>
      </div>
    </section>
  );
}
