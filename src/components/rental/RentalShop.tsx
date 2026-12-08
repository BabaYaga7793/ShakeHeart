"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Check, ChevronDown, Copy, Lock, Mail, Minus, Package, Plus, ShieldCheck, Truck, Wrench } from "lucide-react";
import { AdvisorCard, CallAdvisor } from "@/components/contact/Advisor";
import { WordReveal, Reveal } from "@/components/ui/Motion";
import { EcgLine } from "@/components/ui/Ecg";
import { HeartShape } from "@/components/ui/Brand";
import { products } from "@/lib/products";
import { eur, formula, fromPrice, optionsFor, quote, rental, takeRentalPreset, type FormulaKey, type ModelKey } from "@/lib/rental";
import { site } from "@/lib/site";

const ease = [0.16, 1, 0.3, 1] as const;
const images: Record<ModelKey, string> = { "beneheart-c1a": "/img/c1a-open.webp", "beneheart-c2": "/img/c2-open.webp" };
const tagline: Record<ModelKey, string> = { "beneheart-c1a": "Guidage vocal, compact", "beneheart-c2": "Écran couleur 7\", guidage animé" };

type Customer = { company: string; siret: string; name: string; email: string; phone: string; address: string; zip: string; city: string; date: string };

export default function RentalShop() {
  const [model, setModel] = useState<ModelKey>("beneheart-c1a");
  const [version, setVersion] = useState<"semi" | "auto">("semi");
  const [f, setF] = useState<FormulaKey>("tout-compris");
  const [qty, setQty] = useState(1);
  const [options, setOptions] = useState<string[]>([]);
  const [phase, setPhase] = useState<"config" | "checkout" | "done" | "fallback">("config");
  const [ref, setRef] = useState("");

  useEffect(() => {
    const p = takeRentalPreset();
    const q = new URLSearchParams(window.location.search);
    const m = (p.model ?? q.get("modele")) as ModelKey | null;
    if (m && (m === "beneheart-c1a" || m === "beneheart-c2")) setModel(m);
    if (q.get("commande")) { setRef(q.get("commande")!); setPhase("done"); }
  }, []);

  const q = useMemo(() => quote(model, f, qty, options), [model, f, qty, options]);
  const product = products.find((p) => p.slug === model)!;
  const toggle = (k: string) => setOptions((o) => (o.includes(k) ? o.filter((x) => x !== k) : [...o, k]));
  const goCheckout = () => { setPhase("checkout"); requestAnimationFrame(() => document.getElementById("commande")?.scrollIntoView({ behavior: "smooth" })); };

  return (
    <>
      {/* En-tête */}
      <section className="relative isolate overflow-hidden pb-10 pt-32 md:pt-44">
        <HeartShape className="pointer-events-none absolute -right-24 -top-16 -z-10 w-[460px] rotate-12 text-orange/10 md:w-[620px]" />
        <div className="container-x grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="eyebrow flex flex-wrap items-center gap-3 text-cyan">Location en ligne <span className="rounded-full bg-navy px-3 py-1 text-[0.7rem] tracking-[0.12em] text-white">Réservée aux professionnels</span></p>
            <WordReveal as="h1" immediate delay={0.1} text={"Louez votre défibrillateur.\nOn s'occupe du reste."} accent={["reste"]} className="t-xl mt-5 balance" />
            <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.8 }} className="mt-6 max-w-xl text-lg text-navy/70 md:text-xl pretty">
              Deux formules au choix : <b className="text-navy">Essentiel dès {eur(formula("essentiel").prices["beneheart-c1a"])} HT/mois</b>, maintenance comprise, ou <b className="text-navy">Tout compris dès {eur(formula("tout-compris").prices["beneheart-c1a"])} HT/mois</b>, avec en plus l&apos;installation, les électrodes et batteries de remplacement, l&apos;aide Géo&apos;DAE et un appareil de remplacement en cas de panne.
            </motion.p>
          </div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="md:col-span-4 md:justify-self-end">
            <CallAdvisor variant="chip" context="Page location" />
          </motion.div>
        </div>
        <div className="container-x mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm font-semibold text-navy/75">
          {[{ I: Truck, t: "Livré chez vous" }, { I: Wrench, t: "Maintenance incluse" }, { I: Package, t: "Deux formules claires" }, { I: ShieldCheck, t: "Sans investissement" }].map(({ I, t }) => (
            <span key={t} className="inline-flex items-center gap-2"><I size={17} className="text-orange" />{t}</span>
          ))}
        </div>
      </section>

      <AnimatePresence mode="wait">
        {phase === "config" && (
          <motion.section key="config" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="container-x grid gap-6 pb-20 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
            {/* Visuel + contenu de l'offre */}
            <div className="space-y-6">
              <div className="relative overflow-hidden rounded-[34px] bg-[radial-gradient(circle_at_50%_40%,#ffffff,#e8f2f8_75%)]">
                <div className="flex gap-2 p-4" role="tablist" aria-label="Choix du modèle">
                  {(["beneheart-c1a", "beneheart-c2"] as ModelKey[]).map((m) => (
                    <button key={m} role="tab" aria-selected={model === m} onClick={() => setModel(m)} className={`relative flex-1 rounded-2xl px-4 py-3 text-left transition ${model === m ? "text-white" : "bg-white/70 hover:bg-white"}`}>
                      {model === m && <motion.span layoutId="model-pill" className="absolute inset-0 rounded-2xl bg-navy" transition={{ type: "spring", stiffness: 380, damping: 34 }} />}
                      <span className="relative block font-display font-bold">{products.find((p) => p.slug === m)!.model}</span>
                      <span className={`relative block text-sm ${model === m ? "text-white/75" : "text-navy/65"}`}>dès {eur(fromPrice(m))} HT/mois</span>
                    </button>
                  ))}
                </div>
                <div className="relative aspect-[1.25]">
                  <div aria-hidden className="absolute inset-x-[22%] bottom-[10%] h-[8%] rounded-[50%] bg-navy/25 blur-2xl" />
                  <AnimatePresence mode="popLayout">
                    <motion.div key={model} initial={{ opacity: 0, y: 30, scale: 0.94 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -20, scale: 0.98 }} transition={{ duration: 0.7, ease }} className="absolute inset-[6%]">
                      <Image src={images[model]} alt={product.imageAlt} fill sizes="(min-width:1024px) 50vw, 92vw" className="object-contain drop-shadow-[0_30px_40px_rgba(7,51,79,.25)]" />
                    </motion.div>
                  </AnimatePresence>
                  <span className="absolute bottom-5 left-5 rounded-full bg-white px-4 py-2 text-sm font-semibold shadow-sm">{tagline[model]}</span>
                </div>
              </div>

              <div>
                <p className="eyebrow text-cyan">Comparer les formules</p>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {rental.formulas.map((fo) => {
                    const active = f === fo.key;
                    return (
                      <button key={fo.key} onClick={() => setF(fo.key)} aria-pressed={active} className={`relative flex flex-col rounded-[28px] p-6 text-left transition duration-300 ${active ? "bg-navy text-white shadow-[0_24px_60px_-30px_rgba(7,51,79,.8)]" : "bg-white hover:-translate-y-0.5"}`}>
                        {fo.key === "tout-compris" && <span className={`absolute right-5 top-5 rounded-full px-3 py-1 text-xs font-bold ${active ? "bg-orange text-white" : "bg-orange/12 text-orange"}`}>Le plus complet</span>}
                        <span className={`text-sm font-semibold ${active ? "text-white/70" : "text-navy/60"}`}>{fo.tagline}</span>
                        <span className="mt-1 font-display text-2xl font-bold">{fo.name}</span>
                        <span className="mt-3 font-display text-4xl font-bold tracking-tight">{eur(fo.prices[model])}<span className={`text-base font-semibold ${active ? "text-white/70" : "text-navy/60"}`}> HT/mois</span></span>
                        <ul className="mt-5 flex-1 space-y-2.5 text-[0.93rem]">
                          {fo.includes.map((x) => (
                            <li key={x} className="flex gap-2.5"><Check size={17} strokeWidth={3} className="mt-0.5 flex-none text-orange" />{x}</li>
                          ))}
                          {fo.excludes.map((x) => (
                            <li key={x} className={`flex gap-2.5 ${active ? "text-white/60" : "text-navy/55"}`}><Minus size={17} className="mt-0.5 flex-none" /><span>{x}</span></li>
                          ))}
                        </ul>
                        <span className={`mt-6 inline-flex min-h-11 items-center justify-center rounded-full font-display font-semibold ${active ? "bg-orange text-white" : "border border-navy/15"}`}>{active ? "Formule choisie" : `Choisir ${fo.name}`}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Carte de commande */}
            <aside className="lg:sticky lg:top-28">
              <div className="overflow-hidden rounded-[34px] bg-white shadow-[0_30px_80px_-40px_rgba(7,51,79,.55)]">
                <div className="p-6 sm:p-7">
                  <p className="font-display text-sm font-semibold text-navy/65">Votre abonnement</p>
                  <p className="t-md mt-1">{product.model}</p>

                  <Group label="Fonctionnement">
                    <div className="grid grid-cols-2 gap-2">
                      {([["semi", "Semi-automatique", "Le témoin appuie sur le bouton"], ["auto", "Entièrement automatique", "Le choc est délivré seul"]] as const).map(([k, t, h]) => (
                        <Choice key={k} active={version === k} onClick={() => setVersion(k)} title={t} hint={h} />
                      ))}
                    </div>
                  </Group>

                  <Group label="Formule">
                    <div className="grid grid-cols-2 gap-2">
                      {rental.formulas.map((fo) => (
                        <button key={fo.key} onClick={() => setF(fo.key)} aria-pressed={f === fo.key} className={`rounded-2xl border p-3 text-left transition active:scale-[.97] ${f === fo.key ? "border-navy bg-navy text-white" : "border-navy/12 hover:border-navy/35"}`}>
                          <span className="block font-display font-bold">{fo.name}</span>
                          <span className={`block text-sm font-semibold ${f === fo.key ? "text-orange" : "text-navy"}`}>{eur(fo.prices[model])}<span className="font-normal opacity-70"> HT/mois</span></span>
                          <span className={`mt-1 block text-[0.72rem] leading-tight ${f === fo.key ? "text-white/70" : "text-navy/60"}`}>{fo.tagline}</span>
                        </button>
                      ))}
                    </div>
                  </Group>

                  <Group label="Options">
                    <div className="space-y-2">
                      {optionsFor(f).map((o) => (
                        <button key={o.key} onClick={() => toggle(o.key)} aria-pressed={options.includes(o.key)} className={`flex w-full items-center gap-3 rounded-2xl border p-3 text-left transition ${options.includes(o.key) ? "border-orange bg-orange/[.06]" : "border-navy/12 hover:border-navy/35"}`}>
                          <span className={`grid h-6 w-6 flex-none place-items-center rounded-md border-2 transition ${options.includes(o.key) ? "border-orange bg-orange text-white" : "border-navy/25"}`}>{options.includes(o.key) && <Check size={14} strokeWidth={3} />}</span>
                          <span className="flex-1"><b className="block text-[0.95rem] font-semibold">{o.label}</b><span className="text-sm text-navy/60">{o.hint}</span></span>
                          <span className="whitespace-nowrap text-sm font-semibold">{o.monthlyHT == null ? "Sur devis" : `+${eur(o.monthlyHT)}/mois`}</span>
                        </button>
                      ))}
                    </div>
                  </Group>


                  <Group label="Nombre d'appareils">
                    <Stepper value={qty} onChange={setQty} />
                  </Group>
                </div>

                <div className="bg-navy p-6 text-white sm:p-7">
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <p className="text-sm text-white/70">Total mensuel</p>
                      <p className="font-display text-4xl font-bold tracking-tight">
                        <motion.span key={q.monthlyHT} initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="inline-block">{eur(q.monthlyHT)}</motion.span>
                        <span className="text-lg font-semibold text-white/70"> HT</span>
                      </p>
                      <p className="text-sm text-white/70">soit {eur(q.monthlyTTC)} TTC · formule {formula(f).name} · engagement {rental.engagementMonths} mois</p>
                      {q.onQuote.length > 0 && <p className="mt-1 text-sm text-orange">+ {q.onQuote.map((o) => o.label.toLowerCase()).join(", ")} : tarif communiqué par un conseiller</p>}
                    </div>
                  </div>
                  <button onClick={goCheckout} className="group mt-5 inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-orange font-display text-lg font-semibold text-white shadow-[0_14px_34px_-14px_rgba(255,134,38,.95)] transition hover:bg-orange-deep active:scale-[.98]">
                    Commander ma location <ArrowRight size={19} className="transition group-hover:translate-x-1" />
                  </button>
                  <p className="mt-3 flex items-center justify-center gap-2 text-xs text-white/70"><Lock size={13} /> Sans paiement à cette étape</p>
                  {!rental.validated && <p className="mt-3 text-center text-xs text-orange">Options et conditions indicatives, en cours de validation.</p>}
                </div>
              </div>
              <div className="mt-4"><AdvisorCard context={`Location ${product.model}, formule ${formula(f).name}`} title="Un doute sur le modèle ? Un conseiller vous guide." /></div>
              <p className="mt-4 text-center text-sm text-navy/65">Vous préférez acheter ? <Link href="/devis" className="font-semibold text-navy underline underline-offset-4 hover:text-cyan">Demandez un devis</Link></p>
            </aside>
          </motion.section>
        )}

        {phase === "checkout" && (
          <Checkout key="checkout" model={model} version={version} f={f} qty={qty} options={options} q={q}
            onBack={() => setPhase("config")}
            onDone={(r) => { setRef(r); setPhase("done"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            onFallback={() => setPhase("fallback")} />
        )}

        {(phase === "done" || phase === "fallback") && (
          <motion.section key="done" id="commande" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="container-x pb-24">
            <div className="mx-auto max-w-2xl rounded-[34px] bg-white p-8 text-center shadow-[0_30px_80px_-50px_rgba(7,51,79,.5)] sm:p-12">
              {phase === "done" ? (
                <>
                  <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-orange text-white"><Check size={36} strokeWidth={2.5} /></span>
                  <h2 className="t-lg mt-6">Commande enregistrée.</h2>
                  {ref && <p className="mt-2 font-display font-semibold text-cyan">Référence {ref}</p>}
                  <p className="mx-auto mt-4 max-w-md text-navy/70">Votre récapitulatif vous a été envoyé par e-mail. Un conseiller vous contacte pour fixer la date d&apos;installation.</p>
                </>
              ) : (
                <FallbackOrder model={model} version={version} f={f} qty={qty} options={options} />
              )}
              <div className="mt-8 flex justify-center"><CallAdvisor variant="solid" context="Après commande" /></div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <HowItWorks />
      <Faq />
    </>
  );
}

function Group({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mt-6">
      <p className="mb-2.5 text-sm font-bold">{label}</p>
      {children}
    </div>
  );
}

function Choice({ active, onClick, title, hint }: { active: boolean; onClick: () => void; title: string; hint: string }) {
  return (
    <button onClick={onClick} aria-pressed={active} className={`rounded-2xl border p-3 text-left transition active:scale-[.97] ${active ? "border-navy bg-navy text-white" : "border-navy/12 hover:border-navy/35"}`}>
      <span className="block text-[0.92rem] font-semibold leading-tight">{title}</span>
      <span className={`mt-1 block text-[0.75rem] leading-tight ${active ? "text-white/70" : "text-navy/60"}`}>{hint}</span>
    </button>
  );
}

function Stepper({ value, onChange }: { value: number; onChange: (n: number) => void }) {
  return (
    <div className="inline-flex items-center rounded-full border border-navy/15">
      <button aria-label="Moins" onClick={() => onChange(Math.max(1, value - 1))} className="grid h-11 w-11 place-items-center rounded-full hover:bg-mist"><Minus size={16} /></button>
      <output aria-live="polite" className="w-10 text-center font-display text-lg font-bold">{value}</output>
      <button aria-label="Plus" onClick={() => onChange(Math.min(20, value + 1))} className="grid h-11 w-11 place-items-center rounded-full hover:bg-mist"><Plus size={16} /></button>
    </div>
  );
}

function Recap({ model, version, f, qty, options, q }: { model: ModelKey; version: string; f: FormulaKey; qty: number; options: string[]; q: ReturnType<typeof quote> }) {
  const p = products.find((x) => x.slug === model)!;
  return (
    <div className="rounded-[30px] bg-navy p-6 text-white sm:p-7">
      <div className="flex items-center gap-4">
        <span className="relative h-20 w-20 flex-none rounded-2xl bg-white/10"><Image src={images[model]} alt="" fill sizes="80px" className="object-contain p-2" /></span>
        <div>
          <p className="font-display text-lg font-bold">{p.model} × {qty}</p>
          <p className="text-sm text-white/70">Formule {formula(f).name} · {version === "auto" ? "entièrement automatique" : "semi-automatique"}</p>
        </div>
      </div>
      <dl className="mt-5 space-y-2 border-t border-white/12 pt-5 text-sm">
        <div className="flex justify-between"><dt className="text-white/70">Formule {formula(f).name}</dt><dd>{eur(q.unit)} × {qty}</dd></div>
        {q.chosen.map((o) => (
          <div key={o.key} className="flex justify-between"><dt className="text-white/70">{o.label}</dt><dd>{o.monthlyHT == null ? "sur devis" : `${eur(o.monthlyHT)} × ${qty}`}</dd></div>
        ))}
        <div className="flex justify-between border-t border-white/12 pt-3 font-display text-lg font-bold"><dt>Total mensuel</dt><dd>{eur(q.monthlyHT)} HT</dd></div>
        <div className="flex justify-between text-white/70"><dt>TTC</dt><dd>{eur(q.monthlyTTC)}</dd></div>
      </dl>
      <p className="mt-4 text-xs text-white/70">Engagement {rental.engagementMonths} mois.{!rental.validated && <span className="text-orange"> Options et conditions indicatives, en cours de validation.</span>}</p>
    </div>
  );
}

function Checkout({ model, version, f, qty, options, q, onBack, onDone, onFallback }: {
  model: ModelKey; version: "semi" | "auto"; f: FormulaKey; qty: number; options: string[]; q: ReturnType<typeof quote>;
  onBack: () => void; onDone: (ref: string) => void; onFallback: () => void;
}) {
  const [c, setC] = useState<Customer>({ company: "", siret: "", name: "", email: "", phone: "", address: "", zip: "", city: "", date: "" });
  const [billing, setBilling] = useState<"monthly" | "annual">("monthly");
  const [accept, setAccept] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const set = (k: keyof Customer, v: string) => setC((s) => ({ ...s, [k]: v }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (c.company.trim().length < 2) er.company = "Nom de l'établissement requis.";
    if (c.name.trim().length < 2) er.name = "Votre nom est requis.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(c.email.trim())) er.email = "Adresse e-mail invalide.";
    if (c.phone.replace(/\D/g, "").length < 9) er.phone = "Numéro requis pour organiser l'installation.";
    if (!c.address.trim()) er.address = "Adresse d'installation requise.";
    if (!/^\d{5}$/.test(c.zip.trim())) er.zip = "Code postal à 5 chiffres.";
    if (c.siret.replace(/\s/g, "").length !== 14) er.siret = "SIRET requis (14 chiffres) : la location est réservée aux professionnels.";
    if (!accept) er.accept = "Acceptez les conditions de location pour continuer.";
    setErrors(er);
    if (Object.keys(er).length) return;
    setSending(true);
    try {
      const r = await fetch("/api/commande", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ model, version, formula: f, qty, options, billing, accept, customer: c }) });
      const j = await r.json().catch(() => ({}));
      if (r.ok && j.checkoutUrl) { window.location.href = j.checkoutUrl; return; }
      if (r.ok) onDone(j.ref ?? "");
      else onFallback();
    } catch {
      onFallback();
    } finally {
      setSending(false);
    }
  };

  return (
    <motion.section id="commande" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.5, ease }} className="container-x scroll-mt-28 pb-20">
      <button onClick={onBack} className="mb-6 inline-flex min-h-11 items-center gap-2 font-semibold text-navy/70 hover:text-navy"><ArrowLeft size={18} /> Modifier mon abonnement</button>
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
        <form onSubmit={submit} noValidate className="rounded-[34px] bg-white p-6 sm:p-10">
          <ol className="flex items-center gap-3 text-sm font-semibold" aria-label="Étapes">
            <li className="inline-flex items-center gap-2 text-navy/60"><span className="grid h-7 w-7 place-items-center rounded-full bg-mist"><Check size={14} /></span>Abonnement</li>
            <span className="h-px w-8 bg-navy/15" />
            <li className="inline-flex items-center gap-2"><span className="grid h-7 w-7 place-items-center rounded-full bg-orange text-white">2</span>Coordonnées</li>
          </ol>
          <h2 className="t-lg mt-6">Où installe-t-on votre défibrillateur ?</h2>

          <fieldset className="mt-8">
            <legend className="font-display font-bold">Votre établissement</legend>
            <p className="mt-1 text-sm text-navy/65">Entreprises, collectivités, associations et établissements recevant du public. Offre non ouverte aux particuliers.</p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <F label="Nom de l'établissement *" id="company" err={errors.company}><input id="company" autoComplete="organization" value={c.company} onChange={(e) => set("company", e.target.value)} className={inp} /></F>
              <F label="SIRET *" id="siret" err={errors.siret}><input id="siret" inputMode="numeric" value={c.siret} onChange={(e) => set("siret", e.target.value)} className={inp} /></F>
              <F label="Adresse d'installation *" id="address" err={errors.address} wide><input id="address" autoComplete="street-address" value={c.address} onChange={(e) => set("address", e.target.value)} className={inp} /></F>
              <F label="Code postal *" id="zip" err={errors.zip}><input id="zip" inputMode="numeric" maxLength={5} autoComplete="postal-code" value={c.zip} onChange={(e) => set("zip", e.target.value)} className={inp} /></F>
              <F label="Ville" id="city"><input id="city" autoComplete="address-level2" value={c.city} onChange={(e) => set("city", e.target.value)} className={inp} /></F>
            </div>
          </fieldset>

          <fieldset className="mt-8">
            <legend className="font-display font-bold">Votre contact</legend>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <F label="Nom et prénom *" id="cname" err={errors.name}><input id="cname" autoComplete="name" value={c.name} onChange={(e) => set("name", e.target.value)} className={inp} /></F>
              <F label="Téléphone *" id="cphone" err={errors.phone}><input id="cphone" type="tel" inputMode="tel" autoComplete="tel" value={c.phone} onChange={(e) => set("phone", e.target.value)} className={inp} /></F>
              <F label="E-mail *" id="cemail" err={errors.email}><input id="cemail" type="email" autoComplete="email" value={c.email} onChange={(e) => set("email", e.target.value)} className={inp} /></F>
              <F label="Installation souhaitée à partir du" id="cdate"><input id="cdate" type="date" value={c.date} onChange={(e) => set("date", e.target.value)} className={inp} /></F>
            </div>
          </fieldset>

          <fieldset className="mt-8">
            <legend className="font-display font-bold">Paiement</legend>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              <Choice active={billing === "monthly"} onClick={() => setBilling("monthly")} title={`Mensuel — ${eur(q.monthlyHT)} HT`} hint="Prélèvement chaque mois" />
              <Choice active={billing === "annual"} onClick={() => setBilling("annual")} title={`Annuel — ${eur(q.monthlyHT * 12)} HT`} hint="Un prélèvement par an" />
            </div>
          </fieldset>

          <label className="mt-8 flex cursor-pointer items-start gap-3 text-sm text-navy/80">
            <input type="checkbox" checked={accept} onChange={(e) => setAccept(e.target.checked)} className="mt-0.5 h-5 w-5 flex-none accent-orange" />
            <span>J&apos;accepte les <Link href="/conditions-generales-de-location" className="underline">conditions générales de location</Link> et l&apos;utilisation de mes données pour traiter ma commande.</span>
          </label>
          {errors.accept && <p role="alert" className="mt-2 text-sm font-semibold text-[#c2410c]">{errors.accept}</p>}

          <button type="submit" disabled={sending} className="group mt-8 inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-orange font-display text-lg font-semibold text-white shadow-[0_14px_34px_-14px_rgba(255,134,38,.95)] transition hover:bg-orange-deep active:scale-[.98] disabled:opacity-60 sm:w-auto sm:px-10">
            {sending ? "Envoi en cours…" : "Valider ma commande"} <ArrowRight size={19} className="transition group-hover:translate-x-1" />
          </button>
        </form>

        <aside className="space-y-4 lg:sticky lg:top-28">
          <Recap model={model} version={version} f={f} qty={qty} options={options} q={q} />
          <AdvisorCard context="Pendant la commande" title="Besoin d'aide pour commander ?" />
        </aside>
      </div>
    </motion.section>
  );
}

function FallbackOrder({ model, version, f, qty, options }: { model: ModelKey; version: string; f: FormulaKey; qty: number; options: string[] }) {
  const q = quote(model, f, qty, options);
  const p = products.find((x) => x.slug === model)!;
  const body = `Commande de location\nModèle : ${p.model} (${version === "auto" ? "entièrement automatique" : "semi-automatique"})\nFormule : ${formula(f).name}\nQuantité : ${qty}\nOptions : ${q.chosen.map((o) => o.label).join(", ") || "aucune"}\nLoyer : ${q.monthlyHT.toFixed(2)} € HT/mois`;
  return (
    <>
      <h2 className="t-md">Votre commande n&apos;est pas encore partie.</h2>
      <p className="mx-auto mt-3 max-w-md text-navy/70">La commande en ligne n&apos;est pas encore activée sur ce site. Envoyez-la par e-mail, elle est déjà rédigée, ou appelez un conseiller.</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <a href={`mailto:${site.email}?subject=${encodeURIComponent("Commande de location")}&body=${encodeURIComponent(body)}`} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-orange px-6 font-semibold text-white"><Mail size={17} /> Envoyer ma commande</a>
        <button onClick={() => navigator.clipboard?.writeText(body).catch(() => {})} className="inline-flex min-h-12 items-center gap-2 rounded-full border border-navy/15 px-6 font-semibold"><Copy size={17} /> Copier</button>
      </div>
      <p className="mt-3 text-xs text-navy/60">{site.email}</p>
    </>
  );
}

function F({ label, id, err, wide, children }: { label: string; id: string; err?: string; wide?: boolean; children: React.ReactNode }) {
  return (
    <div className={wide ? "sm:col-span-2" : ""}>
      <label htmlFor={id} className="text-sm font-semibold">{label}</label>
      {children}
      {err && <p role="alert" className="mt-1.5 text-sm font-semibold text-[#c2410c]">{err}</p>}
    </div>
  );
}

const inp = "mt-1.5 block w-full min-h-12 rounded-2xl border border-navy/15 bg-white px-4 text-base outline-none transition focus:border-cyan focus:ring-4 focus:ring-cyan/15";

function HowItWorks() {
  const steps = [
    { t: "Vous commandez en ligne", d: "Modèle, durée, options : votre abonnement en deux minutes." },
    { t: "On installe", d: "Un conseiller fixe la date avec vous. Pose, signalétique et mise en service." },
    { t: "On veille sur l'appareil", d: "Maintenance incluse dans les deux formules. Avec Tout compris, les électrodes et la batterie sont remplacées sans frais." },
  ];
  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white md:py-28">
      <div className="container-x">
        <p className="eyebrow text-orange">Comment ça marche</p>
        <h2 className="t-xl mt-5 max-w-[14ch] balance">Trois étapes. Aucune à gérer seul.</h2>
        <ol className="mt-12 grid gap-4 md:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.t} delay={i * 0.1} className="rounded-[28px] bg-white/[.06] p-7">
              <span className="font-display text-6xl font-extrabold leading-none text-orange">{i + 1}</span>
              <p className="t-md mt-6">{s.t}</p>
              <p className="mt-3 text-white/70">{s.d}</p>
            </Reveal>
          ))}
        </ol>
      </div>
      <EcgLine className="mt-16 h-16 w-full" beats={[0.3, 0.65]} stroke="#0097CF" width={2} inView pulse={false} />
    </section>
  );
}

function Faq() {
  const items = [
    { q: "Pourquoi louer plutôt qu'acheter ?", a: "Pas d'investissement de départ, un budget mensuel fixe et, avec la formule Tout compris, aucun frais à prévoir : maintenance, électrodes et batterie de remplacement, installation sont inclus." },
    { q: "Quelle différence entre Essentiel et Tout compris ?", a: `Essentiel (${eur(formula("essentiel").prices["beneheart-c1a"])} HT/mois pour le C1A, ${eur(formula("essentiel").prices["beneheart-c2"])} pour le C2) : ${formula("essentiel").includes.join(", ").toLowerCase()}. Tout compris (${eur(formula("tout-compris").prices["beneheart-c1a"])} HT/mois pour le C1A, ${eur(formula("tout-compris").prices["beneheart-c2"])} pour le C2) : ${formula("tout-compris").includes.join(", ").toLowerCase()}.` },
    { q: "Que dois-je payer en plus avec Essentiel ?", a: "La maintenance est incluse. En revanche, l'installation sur place et le remplacement des électrodes et de la batterie sont facturés à part. Avec Tout compris, tout cela est inclus, ainsi que l'aide à la déclaration Géo'DAE et un appareil de remplacement en cas de panne." },
    { q: "Comment se passe le paiement ?", a: "Par prélèvement, chaque mois ou une fois par an, selon votre choix au moment de la commande." },
    { q: "Les particuliers peuvent-ils louer ?", a: "Non. La location en ligne est réservée aux professionnels : entreprises, collectivités, associations, établissements scolaires, salles de sport, EHPAD et ESAT. Un numéro SIRET est demandé à la commande." },
    { q: "Je préfère acheter, c'est possible ?", a: "Oui. L'achat se fait sur devis : décrivez votre besoin dans notre formulaire ou appelez un conseiller." },
    { q: "Mon établissement est-il obligé d'être équipé ?", a: "Cela dépend de votre classement ERP. Notre page Réglementation résume les obligations, avec les textes officiels." },
  ];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="container-x grid gap-10 py-20 md:grid-cols-12 md:py-28">
      <div className="md:col-span-4">
        <p className="eyebrow text-cyan">Questions fréquentes</p>
        <h2 className="t-lg mt-4">Tout savoir sur la location.</h2>
        <div className="mt-8"><AdvisorCard context="FAQ location" title="Votre question n'y est pas ?" /></div>
      </div>
      <div className="divide-y divide-navy/10 rounded-[30px] bg-white md:col-span-8">
        {items.map((it, i) => (
          <div key={it.q}>
            <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-display text-lg font-semibold sm:px-8">
              {it.q}
              <ChevronDown className={`flex-none transition ${open === i ? "rotate-180 text-orange" : "text-navy/50"}`} />
            </button>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease }} className="overflow-hidden">
                  <p className="px-6 pb-6 text-navy/70 sm:px-8">{it.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
}
