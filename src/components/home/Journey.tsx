"use client";

import { useEffect, useRef } from "react";
import { MessagesSquare, ClipboardCheck, Hammer, Users, RefreshCw } from "lucide-react";
import Cta from "@/components/ui/Cta";

const steps = [
  { t: "Échange", d: "Nous découvrons votre lieu, votre public et vos contraintes. Sans jargon.", I: MessagesSquare },
  { t: "Conseil", d: "Choix du modèle, achat ou location : vous recevez un devis clair, en euros HT.", I: ClipboardCheck },
  { t: "Installation", d: "Emplacement, boîtier, signalétique et aide à la déclaration Géo'DAE.", I: Hammer },
  { t: "Sensibilisation", d: "Vos équipes savent alerter, masser et utiliser l'appareil.", I: Users },
  { t: "Suivi", d: "Électrodes, batterie, vérifications : nous gardons l'œil sur les échéances.", I: RefreshCw },
];

/** Défilement horizontal contrôlé (desktop) ; carrousel tactile natif sur mobile. */
export default function Journey() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mm: { revert: () => void } | undefined;
    let cancelled = false;
    (async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (cancelled || !root.current) return;
      gsap.registerPlugin(ScrollTrigger);
      const m = gsap.matchMedia();
      m.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current!;
        const dist = () => el.scrollWidth - window.innerWidth + 80;
        gsap.to(el, {
          x: () => -dist(),
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: () => "+=" + dist(), pin: true, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1 },
        });
        gsap.fromTo(bar.current, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: () => "+=" + dist(), scrub: true } });
      });
      mm = m;
    })();
    return () => { cancelled = true; mm?.revert(); };
  }, []);

  return (
    <section ref={root} className="relative overflow-hidden bg-paper py-20 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:py-0">
      <div className="container-x flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow text-cyan">Votre projet, étape par étape</p>
          <h2 className="t-xl mt-5 max-w-[16ch] balance">Cinq temps, <span className="text-orange">zéro</span> angle mort.</h2>
        </div>
        <Cta quote variant="dark" className="self-start md:self-auto">Être accompagné dans mon projet</Cta>
      </div>

      <div className="snap-x-row mt-12 lg:overflow-visible lg:[scroll-snap-type:none]">
        <div ref={track} className="flex w-max gap-4 px-[max(20px,4vw)] lg:gap-6 lg:pl-[max(56px,calc((100vw-1360px)/2+56px))]">
          {steps.map(({ t, d, I }, i) => (
            <article key={t} className="group relative flex h-[340px] w-[78vw] max-w-[420px] flex-col justify-between overflow-hidden rounded-[30px] border border-navy/10 bg-white p-7 transition duration-500 hover:-translate-y-1 hover:border-navy/25 sm:w-[46vw] lg:h-[420px] lg:w-[400px]">
              <div className="flex items-start justify-between">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-mist text-cyan transition duration-500 group-hover:bg-orange group-hover:text-white"><I size={24} /></span>
                <span className="font-display text-[5.5rem] font-extrabold leading-none tracking-[-0.06em] text-navy/[.07]">{i + 1}</span>
              </div>
              <div>
                <h3 className="t-md">{t}</h3>
                <p className="mt-3 text-navy/68 pretty">{d}</p>
              </div>
            </article>
          ))}
          <div className="flex h-[340px] w-[78vw] max-w-[420px] flex-col justify-between rounded-[30px] bg-navy p-7 text-white sm:w-[46vw] lg:h-[420px] lg:w-[400px]">
            <p className="t-md">Et après ? Vous êtes prêt.</p>
            <Cta quote={{ service: "vente" }} variant="primary">Recevoir mon devis personnalisé</Cta>
          </div>
        </div>
      </div>

      <div className="container-x mt-10 hidden lg:block">
        <div className="h-[3px] overflow-hidden rounded-full bg-navy/10"><div ref={bar} className="h-full origin-left rounded-full bg-orange" style={{ transform: "scaleX(0)" }} /></div>
      </div>
    </section>
  );
}
