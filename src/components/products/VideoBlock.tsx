"use client";

import VideoPlayer from "@/components/ui/VideoPlayer";
import { Reveal } from "@/components/ui/Motion";
import Cta from "@/components/ui/Cta";

/** Vidéo animée SHAKE Heart : les gestes qui sauvent, étape par étape. */
export default function VideoBlock({ cta = { label: "Louer un défibrillateur", href: "/location" } }: { cta?: { label: string; href: string } }) {
  return (
    <section className="container-x grid gap-10 pb-20 md:pb-28 lg:grid-cols-12 lg:items-center">
      <Reveal className="lg:col-span-4">
        <p className="eyebrow text-cyan">En vidéo · 1 min 10</p>
        <h2 className="t-lg mt-4">Les bons gestes, en six étapes.</h2>
        <p className="mt-4 text-lg text-navy/70 pretty">
          Appeler le 15, coller les électrodes, laisser l&apos;appareil analyser et choquer, puis alterner 30 compressions et 2 insufflations pendant 2 minutes en suivant son métronome. Ensuite, ne plus toucher la victime pendant l&apos;analyse et suivre ses instructions jusqu&apos;à l&apos;arrivée des secours.
        </p>
        <p className="mt-3 text-sm text-navy/60">Vidéo pédagogique : elle ne remplace pas une formation aux gestes qui sauvent.</p>
        <div className="mt-8"><Cta href={cta.href} variant="primary">{cta.label}</Cta></div>
      </Reveal>
      <Reveal delay={0.1} className="lg:col-span-8">
        <VideoPlayer src="/video/gestes-qui-sauvent-v3.mp4" poster="/img/video-gestes-poster.webp" title="Arrêt cardiaque : les bons gestes avec un défibrillateur" />
      </Reveal>
    </section>
  );
}
