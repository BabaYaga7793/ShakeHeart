"use client";
import Link from "next/link";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft, ArrowRight, Building2, CalendarClock, Check, Dumbbell, GraduationCap, HeartHandshake,
  Landmark, Mail, Minus, Music2, Plus, ShoppingBag, Sparkles, Users, Wrench, Copy, HelpCircle, Hammer,
} from "lucide-react";
import { site } from "@/lib/site";
import type { ServiceKey } from "@/lib/content";

export type QuotePreset = { service?: ServiceKey; product?: "beneheart-c1a" | "beneheart-c2"; sector?: string };

const needOptions: { key: ServiceKey; label: string; hint: string; icon: React.ElementType }[] = [
  { key: "vente", label: "Acheter", hint: "Un ou plusieurs appareils", icon: ShoppingBag },
  { key: "location", label: "Louer", hint: "Ou commandez en ligne", icon: CalendarClock },
  { key: "installation", label: "Installer", hint: "Boîtier, signalétique, Géo'DAE", icon: Hammer },
  { key: "formation", label: "Former", hint: "Sensibiliser mes équipes", icon: Users },
  { key: "maintenance", label: "Entretenir", hint: "Un DAE déjà en place", icon: Wrench },
];

const sectorOptions = [
  { key: "entreprises", label: "Entreprise", icon: Building2 },
  { key: "collectivites", label: "Collectivité", icon: Landmark },
  { key: "scolaire", label: "Établissement scolaire", icon: GraduationCap },
  { key: "sport", label: "Salle de sport", icon: Dumbbell },
  { key: "danse-jeux", label: "Salle de danse ou de jeux", icon: Music2 },
  { key: "ehpad-esat", label: "EHPAD ou ESAT", icon: HeartHandshake },
  { key: "autre", label: "Autre lieu", icon: Sparkles },
];

const modelOptions = [
  { key: "beneheart-c1a", label: "BeneHeart C1A", hint: "Guidage vocal, sans écran" },
  { key: "beneheart-c2", label: "BeneHeart C2", hint: "Écran couleur 7\"" },
  { key: "conseil", label: "Je souhaite être conseillé", hint: "On choisit ensemble" },
];

const teamSizes = ["Moins de 10", "10 à 25", "25 à 50", "Plus de 50"];

type Data = {
  needs: ServiceKey[];
  sector: string;
  model: string;
  qty: number;
  existing: string;
  team: string;
  name: string;
  org: string;
  email: string;
  phone: string;
  zip: string;
  message: string;
  consent: boolean;
  website: string; // pot de miel anti-spam
};

const labelOf = (arr: { key: string; label: string }[], k: string) => arr.find((a) => a.key === k)?.label ?? k;

export default function QuoteForm({ preset, compact = false }: { preset?: QuotePreset; compact?: boolean }) {
  const [d, setD] = useState<Data>({
    needs: preset?.service ? [preset.service] : preset?.product ? ["vente"] : [],
    sector: preset?.sector ?? "",
    model: preset?.product ?? "",
    qty: 1,
    existing: "",
    team: "",
    name: "", org: "", email: "", phone: "", zip: "", message: "", consent: false, website: "",
  });
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "fallback">("idle");

  const set = <K extends keyof Data>(k: K, v: Data[K]) => setD((s) => ({ ...s, [k]: v }));
  const toggleNeed = (k: ServiceKey) =>
    setD((s) => ({ ...s, needs: s.needs.includes(k) ? s.needs.filter((n) => n !== k) : [...s.needs, k] }));

  const wantsDevice = d.needs.includes("vente") || d.needs.includes("location");
  const steps = useMemo(() => {
    const s = ["besoin", "lieu"];
    if (wantsDevice || d.needs.includes("maintenance") || d.needs.includes("formation")) s.push("details");
    s.push("contact", "recap");
    return s;
  }, [wantsDevice, d.needs]);
  const current = steps[step];
  const progress = status === "sent" || status === "fallback" ? 100 : Math.round(((step + 1) / steps.length) * 100);

  const validate = () => {
    const e: Record<string, string> = {};
    if (current === "besoin" && d.needs.length === 0) e.needs = "Choisissez au moins un besoin.";
    if (current === "lieu" && !d.sector) e.sector = "Indiquez votre type d'établissement.";
    if (current === "details" && wantsDevice && !d.model) e.model = "Choisissez un modèle ou demandez conseil.";
    if (current === "contact") {
      if (d.name.trim().length < 2) e.name = "Votre nom est nécessaire pour vous répondre.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email.trim())) e.email = "Adresse e-mail invalide.";
      if (d.zip && !/^\d{5}$/.test(d.zip.trim())) e.zip = "Code postal à 5 chiffres.";
      if (!d.consent) e.consent = "Votre accord est nécessaire pour traiter la demande.";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => { if (validate()) { setDir(1); setStep((s) => Math.min(s + 1, steps.length - 1)); } };
  const back = () => { setDir(-1); setErrors({}); setStep((s) => Math.max(s - 1, 0)); };

  const summary = [
    ["Besoin", d.needs.map((n) => labelOf(needOptions, n)).join(", ")],
    ["Établissement", labelOf(sectorOptions, d.sector)],
    ...(wantsDevice ? [["Modèle", labelOf(modelOptions, d.model)], ["Quantité", String(d.qty)]] : []),
    ...(d.needs.includes("maintenance") && d.existing ? [["Appareil existant", d.existing]] : []),
    ...(d.needs.includes("formation") && d.team ? [["Personnes à former", d.team]] : []),
    ["Contact", [d.name, d.org].filter(Boolean).join(" — ")],
    ["E-mail", d.email],
    ...(d.phone ? [["Téléphone", d.phone]] : []),
    ...(d.zip ? [["Code postal", d.zip]] : []),
    ...(d.message ? [["Message", d.message]] : []),
  ] as [string, string][];

  const mailBody = summary.map(([k, v]) => `${k} : ${v}`).join("\n");
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent("Demande de devis — " + labelOf(sectorOptions, d.sector))}&body=${encodeURIComponent(mailBody)}`;

  const submit = async () => {
    setStatus("sending");
    try {
      const res = await fetch("/api/devis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...d, summary }),
      });
      if (res.ok) setStatus("sent");
      else setStatus("fallback");
    } catch {
      setStatus("fallback");
    }
  };

  const variants = {
    in: (dir: number) => ({ x: dir * 40, opacity: 0 }),
    on: { x: 0, opacity: 1 },
    out: (dir: number) => ({ x: dir * -40, opacity: 0 }),
  };

  return (
    <div className={compact ? "p-6 pt-8 sm:p-10" : "p-6 sm:p-10 lg:p-14"}>
      <div className="max-w-xl pr-12">
        <p className="eyebrow text-orange">Demande de devis</p>
        <h2 className="t-lg mt-3 balance">Votre sécurité commence ici.</h2>
        <p className="mt-3 text-[1.02rem] text-navy/70 pretty">
          Parlez-nous de votre établissement pour que nous puissions vous proposer une solution adaptée.
        </p>
      </div>

      {/* Barre de progression */}
      <div className="mt-8" aria-hidden={status !== "idle" && status !== "sending"}>
        <div className="flex items-center justify-between text-sm font-semibold text-navy/60">
          <span>{status === "sent" || status === "fallback" ? "Terminé" : `Étape ${step + 1} sur ${steps.length}`}</span>
          <span>{progress} %</span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-navy/10" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
          <motion.div className="h-full rounded-full bg-gradient-to-r from-cyan to-orange" animate={{ width: `${progress}%` }} transition={{ ease: [0.16, 1, 0.3, 1], duration: 0.6 }} />
        </div>
      </div>

      <div className="relative mt-8 min-h-[340px]">
        <AnimatePresence mode="wait" custom={dir} initial={false}>
          {status === "sent" ? (
            <motion.div key="sent" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="py-6 text-center">
              <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-orange text-white">
                <Check size={38} strokeWidth={2.5} />
              </div>
              <h3 className="t-md mt-6">Demande bien reçue.</h3>
              <p className="mx-auto mt-3 max-w-md text-navy/70">
                Merci {d.name.split(" ")[0]}. Votre demande a été transmise à notre équipe. Une copie de votre récapitulatif vous attend dans votre boîte mail.
              </p>
            </motion.div>
          ) : status === "fallback" ? (
            <motion.div key="fb" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-3xl border border-navy/10 bg-white p-6 sm:p-8">
              <h3 className="t-md">Encore un clic pour envoyer.</h3>
              <p className="mt-3 text-navy/70 pretty">
                L&apos;envoi automatique n&apos;est pas encore activé sur ce site. Votre demande n&apos;a donc pas été transmise :
                ouvrez-la dans votre messagerie, elle est déjà rédigée.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={mailto} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-orange px-6 font-semibold text-white transition hover:bg-orange-deep">
                  <Mail size={18} /> Ouvrir dans ma messagerie
                </a>
                <button
                  type="button"
                  onClick={() => navigator.clipboard?.writeText(mailBody).catch(() => {})}
                  className="inline-flex min-h-12 items-center gap-2 rounded-full border border-navy/15 px-6 font-semibold transition hover:border-navy"
                >
                  <Copy size={18} /> Copier le récapitulatif
                </button>
              </div>
              <p className="mt-4 text-sm text-navy/60">Adresse : {site.email}</p>
            </motion.div>
          ) : (
            <motion.div key={current} custom={dir} variants={variants} initial="in" animate="on" exit="out" transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}>
              {current === "besoin" && (
                <fieldset>
                  <legend className="t-md">De quoi avez-vous besoin ?</legend>
                  <p className="mt-1 text-sm text-navy/60">Plusieurs choix possibles.</p>
                  <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {needOptions.map((o) => (
                      <ChoiceCard key={o.key} active={d.needs.includes(o.key)} onClick={() => toggleNeed(o.key)} icon={o.icon} label={o.label} hint={o.hint} multi />
                    ))}
                  </div>
                  <Err msg={errors.needs} />
                </fieldset>
              )}

              {current === "lieu" && (
                <fieldset>
                  <legend className="t-md">Quel est votre établissement ?</legend>
                  <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {sectorOptions.map((o) => (
                      <ChoiceCard key={o.key} active={d.sector === o.key} onClick={() => set("sector", o.key)} icon={o.icon} label={o.label} />
                    ))}
                  </div>
                  <Err msg={errors.sector} />
                </fieldset>
              )}

              {current === "details" && (
                <div className="space-y-8">
                  {wantsDevice && (
                    <fieldset>
                      <legend className="t-md">Quel défibrillateur ?</legend>
                      <div className="mt-5 grid gap-3 sm:grid-cols-3">
                        {modelOptions.map((o) => (
                          <ChoiceCard key={o.key} active={d.model === o.key} onClick={() => set("model", o.key)} icon={o.key === "conseil" ? HelpCircle : HeartHandshake} label={o.label} hint={o.hint} />
                        ))}
                      </div>
                      <Err msg={errors.model} />
                      <div className="mt-6 flex items-center gap-4">
                        <span id="qty-l" className="font-semibold">Nombre d&apos;appareils</span>
                        <div className="flex items-center rounded-full border border-navy/15 bg-white" role="group" aria-labelledby="qty-l">
                          <button type="button" aria-label="Moins" onClick={() => set("qty", Math.max(1, d.qty - 1))} className="grid h-11 w-11 place-items-center rounded-full hover:bg-mist"><Minus size={16} /></button>
                          <output className="w-10 text-center text-lg font-bold" aria-live="polite">{d.qty}</output>
                          <button type="button" aria-label="Plus" onClick={() => set("qty", Math.min(99, d.qty + 1))} className="grid h-11 w-11 place-items-center rounded-full hover:bg-mist"><Plus size={16} /></button>
                        </div>
                      </div>
                    </fieldset>
                  )}
                  {d.needs.includes("maintenance") && (
                    <Field label="Votre appareil actuel (marque, modèle, nombre)" htmlFor="existing">
                      <input id="existing" value={d.existing} onChange={(e) => set("existing", e.target.value)} placeholder="Ex. 2 appareils, marque et modèle si connus" className={inputCls} />
                    </Field>
                  )}
                  {d.needs.includes("formation") && (
                    <fieldset>
                      <legend className="font-semibold">Combien de personnes à sensibiliser ?</legend>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {teamSizes.map((t) => (
                          <button key={t} type="button" onClick={() => set("team", t)} aria-pressed={d.team === t}
                            className={`min-h-11 rounded-full border px-5 text-sm font-semibold transition ${d.team === t ? "border-navy bg-navy text-white" : "border-navy/15 bg-white hover:border-navy/40"}`}>
                            {t}
                          </button>
                        ))}
                      </div>
                    </fieldset>
                  )}
                </div>
              )}

              {current === "contact" && (
                <div>
                  <p className="t-md">Comment vous recontacter ?</p>
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <Field label="Nom et prénom *" htmlFor="name" error={errors.name}>
                      <input id="name" autoComplete="name" value={d.name} onChange={(e) => set("name", e.target.value)} className={inputCls} />
                    </Field>
                    <Field label="Établissement" htmlFor="org">
                      <input id="org" autoComplete="organization" value={d.org} onChange={(e) => set("org", e.target.value)} className={inputCls} />
                    </Field>
                    <Field label="E-mail *" htmlFor="email" error={errors.email}>
                      <input id="email" type="email" autoComplete="email" inputMode="email" value={d.email} onChange={(e) => set("email", e.target.value)} className={inputCls} />
                    </Field>
                    <Field label="Téléphone" htmlFor="phone">
                      <input id="phone" type="tel" autoComplete="tel" inputMode="tel" value={d.phone} onChange={(e) => set("phone", e.target.value)} className={inputCls} />
                    </Field>
                    <Field label="Code postal du lieu" htmlFor="zip" error={errors.zip}>
                      <input id="zip" inputMode="numeric" autoComplete="postal-code" maxLength={5} value={d.zip} onChange={(e) => set("zip", e.target.value)} className={inputCls} />
                    </Field>
                    <Field label="Un détail à ajouter ?" htmlFor="message">
                      <input id="message" value={d.message} onChange={(e) => set("message", e.target.value)} className={inputCls} />
                    </Field>
                    <input tabIndex={-1} autoComplete="off" aria-hidden className="hidden" value={d.website} onChange={(e) => set("website", e.target.value)} name="website" />
                  </div>
                  <label className="mt-5 flex cursor-pointer items-start gap-3 text-sm text-navy/75">
                    <input type="checkbox" checked={d.consent} onChange={(e) => set("consent", e.target.checked)} className="mt-0.5 h-5 w-5 flex-none accent-orange" />
                    <span>J&apos;accepte que SHAKE Heart utilise ces informations pour répondre à ma demande. Elles ne sont jamais revendues (<Link href="/confidentialite" className="underline">confidentialité</Link>).</span>
                  </label>
                  <Err msg={errors.consent} />
                </div>
              )}

              {current === "recap" && (
                <div>
                  <p className="t-md">Tout est juste ?</p>
                  <dl className="mt-5 divide-y divide-navy/10 rounded-3xl border border-navy/10 bg-white">
                    {summary.map(([k, v]) => (
                      <div key={k} className="grid grid-cols-[8.5rem_1fr] gap-3 px-5 py-3 text-[0.95rem] sm:grid-cols-[11rem_1fr]">
                        <dt className="font-semibold text-navy/60">{k}</dt>
                        <dd className="break-words">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {status !== "sent" && status !== "fallback" && (
        <div className="mt-8 flex items-center justify-between gap-3">
          {step > 0 ? (
            <button type="button" onClick={back} className="inline-flex min-h-12 items-center gap-2 rounded-full px-4 font-semibold text-navy/70 transition hover:text-navy">
              <ArrowLeft size={18} /> Retour
            </button>
          ) : <span />}
          {current === "recap" ? (
            <button type="button" onClick={submit} disabled={status === "sending"}
              className="group inline-flex min-h-13 items-center gap-3 rounded-full bg-orange px-7 py-3.5 font-display font-semibold text-white shadow-[0_12px_30px_-12px_rgba(255,134,38,.9)] transition hover:bg-orange-deep active:scale-[.97] disabled:opacity-60">
              {status === "sending" ? "Envoi en cours…" : "Envoyer ma demande"}
              <ArrowRight size={18} className="transition group-hover:translate-x-1" />
            </button>
          ) : (
            <button type="button" onClick={next}
              className="group inline-flex min-h-13 items-center gap-3 rounded-full bg-navy px-7 py-3.5 font-display font-semibold text-white transition hover:bg-cyan active:scale-[.97]">
              Continuer <ArrowRight size={18} className="transition group-hover:translate-x-1" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}

const inputCls =
  "mt-1.5 w-full min-h-12 rounded-2xl border border-navy/15 bg-white px-4 text-base text-navy outline-none transition placeholder:text-navy/35 focus:border-cyan focus:ring-4 focus:ring-cyan/15";

function Field({ label, htmlFor, error, children }: { label: string; htmlFor: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="text-sm font-semibold">{label}</label>
      {children}
      <Err msg={error} />
    </div>
  );
}

function Err({ msg }: { msg?: string }) {
  return msg ? <p role="alert" className="mt-2 text-sm font-semibold text-[#c2410c]">{msg}</p> : null;
}

function ChoiceCard({ active, onClick, icon: Icon, label, hint, multi }: { active: boolean; onClick: () => void; icon: React.ElementType; label: string; hint?: string; multi?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`group relative flex min-h-[112px] flex-col items-start justify-between rounded-3xl border p-4 text-left transition duration-300 active:scale-[.98] ${
        active ? "border-navy bg-navy text-white shadow-lg" : "border-navy/12 bg-white hover:-translate-y-0.5 hover:border-navy/35 hover:shadow-md"
      }`}
    >
      <span className={`grid h-10 w-10 place-items-center rounded-2xl transition ${active ? "bg-orange text-white" : "bg-mist text-cyan group-hover:bg-orange/10 group-hover:text-orange"}`}>
        <Icon size={20} />
      </span>
      <span className="mt-3 block">
        <span className="block font-display font-semibold leading-tight">{label}</span>
        {hint && <span className={`mt-0.5 block text-[0.82rem] ${active ? "text-white/70" : "text-navy/65"}`}>{hint}</span>}
      </span>
      <span className={`absolute right-3 top-3 grid h-6 w-6 place-items-center rounded-full border text-white transition ${active ? "border-orange bg-orange" : multi ? "border-navy/20" : "border-transparent"}`}>
        {active && <Check size={14} strokeWidth={3} />}
      </span>
    </button>
  );
}
