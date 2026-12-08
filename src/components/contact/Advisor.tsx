"use client";

import Image from "next/image";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Headset, Mail, Phone, PhoneCall, X } from "lucide-react";
import { advisor, hasAdvisorPhone, site } from "@/lib/site";

type Ctx = { openCallback: (context?: string) => void };
const AdvisorCtx = createContext<Ctx>({ openCallback: () => {} });
export const useAdvisor = () => useContext(AdvisorCtx);

const slots = ["Dès que possible", "Ce matin", "Cet après-midi", "Demain matin", "Demain après-midi"];

/** Fournit la fenêtre « Être rappelé par un conseiller », utilisable depuis tout le site. */
export function AdvisorProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<{ open: boolean; context?: string }>({ open: false });
  const openCallback = useCallback((context?: string) => setState({ open: true, context }), []);
  const close = () => setState((s) => ({ ...s, open: false }));

  useEffect(() => {
    if (!state.open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [state.open]);

  return (
    <AdvisorCtx.Provider value={{ openCallback }}>
      {children}
      <AnimatePresence>
        {state.open && (
          <motion.div className="fixed inset-0 z-[95] flex items-end justify-center md:items-center md:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-modal="true" aria-label="Être rappelé par un conseiller">
            <button aria-label="Fermer" onClick={close} className="absolute inset-0 bg-navy-deep/55 backdrop-blur-sm" />
            <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 30, opacity: 0 }} transition={{ type: "spring", damping: 30, stiffness: 280 }} className="relative w-full max-w-md overflow-hidden rounded-t-[28px] bg-paper md:rounded-[28px]">
              <button onClick={close} aria-label="Fermer" className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-white shadow-sm transition hover:rotate-90"><X size={18} /></button>
              <CallbackForm context={state.context} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </AdvisorCtx.Provider>
  );
}

export function AdvisorAvatar({ size = 48, ring = true }: { size?: number; ring?: boolean }) {
  return (
    <span className={`relative grid flex-none place-items-center overflow-hidden rounded-full bg-gradient-to-br from-cyan to-navy font-display font-bold text-white ${ring ? "ring-2 ring-white" : ""}`} style={{ width: size, height: size, fontSize: size * 0.42 }}>
      {advisor.photo ? <Image src={advisor.photo} alt="Conseiller SHAKE Heart" fill sizes="96px" className="object-cover" /> : <Headset size={Math.round(size * 0.48)} strokeWidth={2} />}
    </span>
  );
}


/** Bouton « Appeler un conseiller » : appel direct si le numéro est renseigné, sinon demande de rappel. */
export function CallAdvisor({ variant = "chip", context, className = "" }: { variant?: "chip" | "solid" | "light" | "bar" | "icon"; context?: string; className?: string }) {
  const { openCallback } = useAdvisor();
  const label = "Appeler un conseiller";
  const inner = variant === "icon" ? (
    <>
      <AdvisorAvatar size={40} ring={false} />
      <span className="absolute -bottom-1 -right-1 grid h-5 w-5 place-items-center rounded-full bg-orange text-white ring-2 ring-white"><PhoneCall size={11} /></span>
    </>
  ) : (
    <>
      <span className="relative">
        <AdvisorAvatar size={variant === "bar" ? 30 : 34} ring={variant !== "solid"} />
        
      </span>
      <span className="text-left leading-tight">
        <span className="block whitespace-nowrap font-display font-semibold">{variant === "bar" ? "Appeler" : label}</span>
        {variant !== "bar" && hasAdvisorPhone && <span className="block text-xs opacity-70">{advisor.phoneDisplay}</span>}
      </span>
      {variant !== "bar" && <PhoneCall size={16} className="ml-1 opacity-70 transition group-hover:rotate-12" />}
    </>
  );
  const styles = {
    chip: "border border-navy/12 bg-white/80 text-navy hover:border-navy/40 pl-1.5 pr-4 py-1.5",
    solid: "bg-navy text-white hover:bg-cyan pl-1.5 pr-5 py-1.5",
    light: "bg-white text-navy hover:bg-mist pl-1.5 pr-5 py-1.5",
    bar: "border border-navy/15 text-navy px-2 py-1 justify-center",
    icon: "relative !min-h-0 h-10 w-10",
  }[variant];
  const cls = `group inline-flex min-h-12 items-center gap-2.5 rounded-full transition active:scale-[.97] ${styles} ${className}`;
  return hasAdvisorPhone ? (
    <a href={`tel:${advisor.phone}`} className={cls} aria-label={`${label} au ${advisor.phoneDisplay}`} title={label}>{inner}</a>
  ) : (
    <button type="button" onClick={() => openCallback(context)} className={cls} aria-label={`${label} — être rappelé`} title={label}>{inner}</button>
  );
}

/** Carte de contact humaine, à placer près des décisions. */
export function AdvisorCard({ dark = false, context, title }: { dark?: boolean; context?: string; title?: string }) {
  const { openCallback } = useAdvisor();
  return (
    <div className={`rounded-[26px] p-5 ${dark ? "bg-white/[.07] text-white" : "border border-navy/10 bg-white"}`}>
      <div className="flex items-center gap-4">
        <span className="relative"><AdvisorAvatar size={56} /></span>
        <div>
          <p className="font-display text-lg font-bold leading-tight">{title ?? "Une question ? Parlez à un conseiller."}</p>
          <p className={`text-sm ${dark ? "text-white/70" : "text-navy/65"}`}>{advisor.role}{advisor.hours ? ` · ${advisor.hours}` : ""}</p>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {hasAdvisorPhone && (
          <a href={`tel:${advisor.phone}`} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-orange px-5 font-display font-semibold text-white transition hover:bg-orange-deep active:scale-[.97]">
            <Phone size={16} /> {advisor.phoneDisplay}
          </a>
        )}
        <button onClick={() => openCallback(context)} className={`inline-flex min-h-11 items-center gap-2 rounded-full px-5 font-display font-semibold transition active:scale-[.97] ${hasAdvisorPhone ? (dark ? "border border-white/25 hover:border-white" : "border border-navy/15 hover:border-navy") : "bg-orange text-white hover:bg-orange-deep"}`}>
          <PhoneCall size={16} /> Être rappelé
        </button>
      </div>
    </div>
  );
}

function CallbackForm({ context }: { context?: string }) {
  const [d, setD] = useState({ name: "", phone: "", slot: slots[0], org: "", website: "" });
  const [err, setErr] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "fallback">("idle");
  const body = `Demande de rappel par un conseiller\nNom : ${d.name}\nÉtablissement : ${d.org}\nTéléphone : ${d.phone}\nCréneau : ${d.slot}${context ? `\nContexte : ${context}` : ""}`;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (d.name.trim().length < 2) return setErr("Indiquez votre nom.");
    if (d.phone.replace(/\D/g, "").length < 9) return setErr("Indiquez un numéro de téléphone valide.");
    setErr(null);
    setStatus("sending");
    try {
      const r = await fetch("/api/rappel", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...d, context }) });
      setStatus(r.ok ? "sent" : "fallback");
    } catch {
      setStatus("fallback");
    }
  };

  return (
    <div className="p-6 pt-7 sm:p-8">
      <div className="flex items-center gap-4 pr-12">
        <span className="relative"><AdvisorAvatar size={60} /></span>
        <div>
          <p className="font-display text-xl font-bold leading-tight">Un conseiller vous rappelle.</p>
          <p className="text-sm text-navy/65">{advisor.role}</p>
        </div>
      </div>
      {status === "sent" ? (
        <div className="py-8 text-center">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-orange text-white"><Check size={30} strokeWidth={2.5} /></span>
          <p className="t-md mt-5">C&apos;est noté.</p>
          <p className="mt-2 text-navy/70">Un conseiller vous rappelle au {d.phone} ({d.slot.toLowerCase()}).</p>
        </div>
      ) : status === "fallback" ? (
        <div className="mt-6 rounded-2xl border border-navy/10 bg-white p-5">
          <p className="font-display font-semibold">La demande n&apos;a pas pu partir automatiquement.</p>
          <p className="mt-2 text-sm text-navy/70">L&apos;envoi n&apos;est pas encore activé sur ce site. Ouvrez la demande déjà rédigée dans votre messagerie :</p>
          <a href={`mailto:${site.email}?subject=${encodeURIComponent("Demande de rappel par un conseiller")}&body=${encodeURIComponent(body)}`} className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-orange px-5 font-semibold text-white"><Mail size={16} /> Envoyer par e-mail</a>
          <p className="mt-3 text-xs text-navy/60">{site.email}</p>
        </div>
      ) : (
        <form onSubmit={submit} className="mt-6 space-y-4" noValidate>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block text-sm font-semibold">Nom *<input autoComplete="name" value={d.name} onChange={(e) => setD({ ...d, name: e.target.value })} className={inp} /></label>
            <label className="block text-sm font-semibold">Téléphone *<input type="tel" inputMode="tel" autoComplete="tel" value={d.phone} onChange={(e) => setD({ ...d, phone: e.target.value })} className={inp} /></label>
          </div>
          <label className="block text-sm font-semibold">Établissement<input autoComplete="organization" value={d.org} onChange={(e) => setD({ ...d, org: e.target.value })} className={inp} /></label>
          <input tabIndex={-1} aria-hidden className="hidden" value={d.website} onChange={(e) => setD({ ...d, website: e.target.value })} />
          <fieldset>
            <legend className="text-sm font-semibold">Quand préférez-vous être rappelé ?</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {slots.map((s) => (
                <button type="button" key={s} aria-pressed={d.slot === s} onClick={() => setD({ ...d, slot: s })} className={`min-h-10 rounded-full border px-4 text-sm font-semibold transition ${d.slot === s ? "border-navy bg-navy text-white" : "border-navy/15 bg-white hover:border-navy/40"}`}>{s}</button>
              ))}
            </div>
          </fieldset>
          {err && <p role="alert" className="text-sm font-semibold text-[#c2410c]">{err}</p>}
          <button type="submit" disabled={status === "sending"} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-orange font-display font-semibold text-white transition hover:bg-orange-deep active:scale-[.98] disabled:opacity-60">
            <PhoneCall size={17} /> {status === "sending" ? "Envoi…" : "Être rappelé par un conseiller"}
          </button>
          <p className="text-xs text-navy/60">Votre numéro sert uniquement à vous rappeler.</p>
        </form>
      )}
    </div>
  );
}

const inp = "mt-1.5 block w-full min-h-12 rounded-2xl border border-navy/15 bg-white px-4 text-base font-normal outline-none transition focus:border-cyan focus:ring-4 focus:ring-cyan/15";
