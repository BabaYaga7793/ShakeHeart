"use client";

import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin } from "lucide-react";
import Cta from "@/components/ui/Cta";
import { WordReveal, Reveal } from "@/components/ui/Motion";
import { EcgLine } from "@/components/ui/Ecg";
import { HeartShape } from "@/components/ui/Brand";
import { site, hasPhone } from "@/lib/site";
import { products } from "@/lib/products";
import { services } from "@/lib/content";
import { AdvisorCard } from "@/components/contact/Advisor";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-navy text-white">
      {/* Grand final */}
      <section className="relative isolate border-b border-white/10">
        <HeartShape className="pointer-events-none absolute -right-24 -top-10 -z-10 w-[520px] rotate-[18deg] text-cyan/12 md:-right-10 md:w-[640px]" />
        <div className="container-x pb-20 pt-24 md:pb-28 md:pt-36">
          <p className="eyebrow text-orange">Chaque seconde compte</p>
          <WordReveal as="h2" text={"Parce qu'une vie\nn'attend pas."} className="t-mega mt-6 max-w-[11ch] balance" accent={["vie"]} />
          <div className="mt-10 flex flex-col gap-8 md:mt-14 md:flex-row md:items-end md:justify-between">
            <Reveal>
              <p className="max-w-md text-xl text-white/75 md:text-2xl">Ensemble, préparons votre établissement.</p>
            </Reveal>
            <Reveal delay={0.1} className="flex flex-wrap gap-3">
              <Cta href="/location" variant="primary">Parlons de votre projet</Cta>
              <Cta href="/reglementation" variant="outline-light" arrow={false}>Vérifier mes obligations</Cta>
            </Reveal>
          </div>
        </div>
        <EcgLine className="h-16 w-full md:h-24" beats={[0.18, 0.52, 0.86]} stroke="#0097CF" width={2} inView duration={2.6} />
      </section>

      <div className="container-x grid gap-12 py-16 md:grid-cols-[1.3fr_1fr_1fr_1.2fr] md:py-20">
        <div>
          <div className="inline-flex items-center gap-3 rounded-2xl bg-white px-4 py-3">
            <Image src="/img/logo-shakeheart.png" alt="SHAKE Heart" width={907} height={860} className="h-16 w-auto" />
          </div>
          <p className="mt-5 max-w-xs text-white/70">{site.tagline} Spécialiste du matériel cardiaque depuis {site.since}. Offre réservée aux professionnels.</p>
          <div className="mt-6 max-w-sm"><AdvisorCard dark context="Footer" /></div>
        </div>
        <FooterCol title="Défibrillateurs" links={[...products.map((p) => ({ label: p.model, href: `/defibrillateurs/${p.slug}` })), { label: "Comparer les modèles", href: "/defibrillateurs#comparer" }]} />
        <FooterCol title="Solutions" links={services.map((s) => ({ label: s.title, href: `/solutions#${s.key}` }))} />
        <div>
          <p className="eyebrow text-white/70">Contact</p>
          <ul className="mt-5 space-y-3">
            <li><a href={`mailto:${site.email}`} className="inline-flex items-center gap-3 hover:text-orange"><Mail size={17} className="text-orange" />{site.email}</a></li>
            {hasPhone && <li><a href={`tel:${site.phone}`} className="inline-flex items-center gap-3 hover:text-orange"><Phone size={17} className="text-orange" />{site.phoneDisplay}</a></li>}
            {site.address && <li className="inline-flex items-start gap-3 text-white/80"><MapPin size={17} className="mt-1 text-orange" />{site.address}</li>}
          </ul>
          <ul className="mt-8 space-y-2 text-white/70">
            <li><Link href="/reglementation" className="hover:text-white">Réglementation</Link></li>
            <li><Link href="/a-propos" className="hover:text-white">À propos</Link></li>
            <li><Link href="/location" className="hover:text-white">Location en ligne</Link></li>
            <li><Link href="/devis" className="hover:text-white">Achat sur devis</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-6 text-sm text-white/70 md:flex-row md:items-center md:justify-between">
          <p>© {year} SHAKE Heart. Tous droits réservés.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/mentions-legales" className="hover:text-white">Mentions légales</Link>
            <Link href="/confidentialite" className="hover:text-white">Confidentialité</Link>
            <Link href="/conditions-generales-de-location" className="hover:text-white">CGL</Link>
            <span>Mindray et BeneHeart sont des marques de Shenzhen Mindray Bio-Medical Electronics.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <p className="eyebrow text-white/70">{title}</p>
      <ul className="mt-5 space-y-3">
        {links.map((l) => (
          <li key={l.href}><Link href={l.href} className="text-white/85 transition hover:text-orange">{l.label}</Link></li>
        ))}
      </ul>
    </div>
  );
}
