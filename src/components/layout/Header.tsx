"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ChevronDown, Mail, Phone } from "lucide-react";
import { Logo } from "@/components/ui/Brand";
import Cta from "@/components/ui/Cta";
import { nav, site, hasPhone } from "@/lib/site";
import { CallAdvisor } from "@/components/contact/Advisor";
import { products } from "@/lib/products";
import { eur, fromPrice } from "@/lib/rental";
import { services } from "@/lib/content";

const ease = [0.16, 1, 0.3, 1] as const;

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState<null | "products" | "services">(null);
  const [mobile, setMobile] = useState(false);
  const pathname = usePathname();
  const closeT = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => { setMobile(false); setMega(null); }, [pathname]);
  useEffect(() => {
    document.documentElement.style.overflow = mobile ? "hidden" : "";
    const k = (e: KeyboardEvent) => e.key === "Escape" && (setMobile(false), setMega(null));
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [mobile]);

  const openMega = (m: "products" | "services") => { clearTimeout(closeT.current); setMega(m); };
  const scheduleClose = () => { closeT.current = setTimeout(() => setMega(null), 140); };
  const isActive = (href: string) => href !== "/#secteurs" && pathname?.startsWith(href);

  return (
    <>
      <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-navy focus:px-5 focus:py-3 focus:text-white">
        Aller au contenu
      </a>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-[60] flex justify-center px-3 pt-3 sm:px-5 sm:pt-4">
        <div
          onMouseLeave={scheduleClose}
          className={`pointer-events-auto relative w-full max-w-[1320px] rounded-[26px] border transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${
            scrolled || mega
              ? "border-navy/8 bg-white/88 shadow-[0_10px_40px_-18px_rgba(7,51,79,.35)] backdrop-blur-xl"
              : "border-transparent bg-white/0"
          }`}
        >
          <div className={`flex items-center justify-between gap-4 pl-4 pr-2 transition-all duration-500 sm:pl-6 ${scrolled ? "h-[60px]" : "h-[72px]"}`}>
            <Link href="/" aria-label="SHAKE Heart — accueil" className="flex-none">
              <Logo compact={scrolled} />
            </Link>

            <nav aria-label="Navigation principale" className="hidden xl:block">
              <ul className="flex items-center gap-0.5 whitespace-nowrap">
                {nav.map((n) => (
                  <li key={n.href} onMouseEnter={() => (n.mega ? openMega(n.mega) : scheduleClose())}>
                    {n.mega ? (
                      <div className="flex items-center">
                        <Link href={n.href} className={`relative rounded-full px-3 py-2.5 text-[0.93rem] font-semibold transition hover:text-cyan ${isActive(n.href) ? "text-cyan" : "text-navy"}`}>
                          {n.label}
                        </Link>
                        <button
                          aria-label={`Ouvrir le menu ${n.label}`}
                          aria-expanded={mega === n.mega}
                          onClick={() => setMega(mega === n.mega ? null : n.mega!)}
                          className="-ml-2 grid h-8 w-6 place-items-center text-navy/65 hover:text-navy"
                        >
                          <ChevronDown size={15} className={`transition ${mega === n.mega ? "rotate-180" : ""}`} />
                        </button>
                      </div>
                    ) : (
                      <Link href={n.href} className={`rounded-full px-3 py-2.5 text-[0.93rem] font-semibold transition hover:text-cyan ${isActive(n.href) ? "text-cyan" : "text-navy"}`}>
                        {n.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex items-center gap-2">
              <div className="hidden 2xl:block">
                <CallAdvisor variant="chip" context="Header" className="!min-h-11 !py-1" />
              </div>
              <div className="hidden sm:block 2xl:hidden">
                <CallAdvisor variant="icon" context="Header" />
              </div>
              <div className="hidden sm:block">
                <Cta href="/location" variant="primary" className="!min-h-11 !px-5 !py-3 text-[0.92rem]">Louer en ligne</Cta>
              </div>
              <button
                onClick={() => setMobile(true)}
                className="grid h-12 w-12 place-items-center rounded-full bg-navy text-white xl:hidden"
                aria-label="Ouvrir le menu"
                aria-expanded={mobile}
              >
                <span className="flex w-5 flex-col gap-[5px]"><span className="h-[2px] w-full rounded bg-current" /><span className="h-[2px] w-3/4 rounded bg-current" /></span>
              </button>
            </div>
          </div>

          {/* Méga-menu */}
          <AnimatePresence>
            {mega && (
              <motion.div
                onMouseEnter={() => clearTimeout(closeT.current)}
                initial={{ opacity: 0, y: -8, clipPath: "inset(0 0 100% 0 round 26px)" }}
                animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0 round 26px)" }}
                exit={{ opacity: 0, y: -6, clipPath: "inset(0 0 100% 0 round 26px)" }}
                transition={{ duration: 0.45, ease }}
                className="hidden overflow-hidden border-t border-navy/8 xl:block"
              >
                {mega === "products" ? (
                  <div className="grid grid-cols-[1fr_1fr_0.9fr] gap-4 p-5">
                    {products.map((p) => (
                      <Link key={p.slug} href={`/defibrillateurs/${p.slug}`} className="group flex items-center gap-5 rounded-[20px] bg-mist/60 p-4 transition hover:bg-mist">
                        <span className="relative grid h-28 w-28 flex-none place-items-center rounded-2xl bg-white">
                          <Image src={p.thumb} alt="" width={200} height={200} className="h-24 w-24 object-contain transition duration-500 group-hover:scale-110" />
                        </span>
                        <span>
                          <span className="eyebrow text-cyan">Mindray</span>
                          <span className="mt-1 block font-display text-xl font-bold">{p.model}</span>
                          <span className="mt-1 block text-sm text-navy/65">{p.short}</span>
                          <span className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-orange">Location dès {eur(fromPrice(p.slug))} HT/mois <ArrowUpRight size={15} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></span>
                        </span>
                      </Link>
                    ))}
                    <div className="flex flex-col justify-between rounded-[20px] bg-navy p-5 text-white">
                      <p className="font-display text-lg font-semibold leading-snug">Vous hésitez entre les deux modèles ?</p>
                      <div className="mt-4 flex flex-col gap-2 text-sm">
                        <Link href="/defibrillateurs#comparer" className="font-semibold underline-offset-4 hover:underline">Comparer les modèles →</Link>
                        <Link href="/location" className="font-semibold text-orange underline-offset-4 hover:underline">Louer en ligne →</Link>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-5 gap-3 p-5">
                    {services.map((s, i) => (
                      <Link key={s.key} href={`/solutions#${s.key}`} className="group rounded-[20px] p-4 transition hover:bg-mist">
                        <span className="font-display text-sm font-semibold text-orange">0{i + 1}</span>
                        <span className="mt-2 block font-display text-lg font-bold">{s.title}</span>
                        <span className="mt-1 block text-sm leading-snug text-navy/65">{s.lead}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Menu mobile plein écran */}
      <AnimatePresence>
        {mobile && (
          <motion.div
            className="fixed inset-0 z-[80] flex flex-col bg-navy text-white xl:hidden"
            initial={{ clipPath: "circle(0% at calc(100% - 44px) 44px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 44px) 44px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 44px) 44px)" }}
            transition={{ duration: 0.7, ease }}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="flex h-[84px] items-center justify-between px-6">
              <Image src="/img/logo-mark.png" alt="SHAKE Heart" width={120} height={98} className="h-10 w-auto" />
              <button onClick={() => setMobile(false)} className="grid h-12 w-12 place-items-center rounded-full bg-white text-navy" aria-label="Fermer le menu">
                <span className="relative block h-4 w-4"><span className="absolute top-1/2 h-[2px] w-full rotate-45 bg-current" /><span className="absolute top-1/2 h-[2px] w-full -rotate-45 bg-current" /></span>
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto px-6 pb-8 pt-4" aria-label="Navigation mobile">
              <ul>
                {[{ label: "Accueil", href: "/" }, ...nav, { label: "Demande de devis (achat)", href: "/devis" }].map((n, i) => (
                  <motion.li key={n.href} initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.15 + i * 0.05, duration: 0.6, ease }} className="border-b border-white/10">
                    <Link href={n.href} onClick={() => setMobile(false)} className="flex items-center justify-between py-4 font-display text-[1.9rem] font-semibold tracking-tight">
                      {n.label}
                      <ArrowUpRight className="text-orange" />
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="mt-8 space-y-3 text-white/80">
                <div onClick={() => setMobile(false)}><CallAdvisor variant="light" context="Menu mobile" /></div>
                <a href={`mailto:${site.email}`} className="flex items-center gap-3 text-lg"><Mail size={18} className="text-orange" /> {site.email}</a>
                {hasPhone && <a href={`tel:${site.phone}`} className="flex items-center gap-3 text-lg"><Phone size={18} className="text-orange" /> {site.phoneDisplay}</a>}
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
