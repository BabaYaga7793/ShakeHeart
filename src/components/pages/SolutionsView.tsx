"use client";

import Image from "next/image";
import { CalendarClock, Hammer, ShoppingBag, Users, Wrench, Check } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Cta from "@/components/ui/Cta";
import { Reveal } from "@/components/ui/Motion";
import { services } from "@/lib/content";
import Journey from "@/components/home/Journey";

const icons = { vente: ShoppingBag, location: CalendarClock, installation: Hammer, formation: Users, maintenance: Wrench };

export default function SolutionsView() {
  return (
    <>
      <PageHero eyebrow="Nos solutions" title={"De l'achat au suivi,\non s'occupe de tout."} accent={["tout"]} intro="Cinq expertises complémentaires pour que votre défibrillateur soit trouvé, compris et prêt à fonctionner le jour où il le faut.">
        <Cta quote variant="primary">Être accompagné dans mon projet</Cta>
      </PageHero>

      <div className="container-x space-y-6 pb-20 md:space-y-8">
        {services.map((s, i) => {
          const I = icons[s.key];
          const dark = i % 2 === 1;
          return (
            <Reveal key={s.key}>
              <article id={s.key} className={`grid scroll-mt-28 overflow-hidden rounded-[34px] md:grid-cols-2 ${dark ? "bg-navy text-white" : "bg-white"}`}>
                <div className={`flex flex-col p-8 md:p-12 ${i % 2 ? "md:order-2" : ""}`}>
                  <div className="flex items-center gap-3">
                    <span className={`grid h-12 w-12 place-items-center rounded-2xl ${dark ? "bg-white/10 text-cyan" : "bg-mist text-cyan"}`}><I size={22} /></span>
                    <span className="font-display text-sm font-semibold text-orange">0{i + 1}</span>
                  </div>
                  <h2 className="t-lg mt-6">{s.title}</h2>
                  <p className="t-md mt-2 text-orange">{s.lead}</p>
                  <p className={`mt-5 text-lg pretty ${dark ? "text-white/75" : "text-navy/70"}`}>{s.text}</p>
                  <ul className="mt-6 space-y-2.5">
                    {s.points.map((p) => (
                      <li key={p} className="flex gap-3"><Check size={18} strokeWidth={3} className="mt-0.5 flex-none text-orange" />{p}</li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-8">{s.key === "location" ? <Cta href="/location" variant={dark ? "light" : "primary"}>{s.cta}</Cta> : <Cta quote={{ service: s.key }} variant={dark ? "light" : "primary"}>{s.cta}</Cta>}</div>
                </div>
                <div className={`relative min-h-[300px] ${dark ? "bg-[#0a3f61]" : "bg-mist"}`}>
                  {s.image ? (
                    <Image src={s.image} alt="" fill sizes="(min-width:768px) 50vw, 100vw" className={s.image.includes("pack") ? "object-contain p-10" : "object-cover"} />
                  ) : (
                    <div className="absolute inset-0 grid place-items-center p-10">
                      <div className="grid grid-cols-6 gap-2" aria-hidden>
                        {Array.from({ length: 36 }).map((_, k) => (
                          <span key={k} className={`h-8 w-8 rounded-lg md:h-10 md:w-10 ${k < 24 ? "bg-cyan" : "bg-white/15"} ${k === 23 ? "!bg-orange" : ""}`} />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
      <Journey />
    </>
  );
}
