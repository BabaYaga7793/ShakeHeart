"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import QuoteForm, { type QuotePreset } from "./QuoteForm";

type Ctx = { open: (preset?: QuotePreset) => void; close: () => void; isOpen: boolean };
const QuoteCtx = createContext<Ctx>({ open: () => {}, close: () => {}, isOpen: false });
export const useQuote = () => useContext(QuoteCtx);

export function QuoteProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<{ open: boolean; preset?: QuotePreset; n: number }>({ open: false, n: 0 });
  const open = useCallback((preset?: QuotePreset) => setState((s) => ({ open: true, preset, n: s.n + 1 })), []);
  const close = useCallback(() => setState((s) => ({ ...s, open: false })), []);

  useEffect(() => {
    if (!state.open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [state.open, close]);

  return (
    <QuoteCtx.Provider value={{ open, close, isOpen: state.open }}>
      {children}
      <AnimatePresence>
        {state.open && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-end justify-center md:items-center md:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label="Demande de devis"
          >
            <button aria-label="Fermer" onClick={close} className="absolute inset-0 bg-navy-deep/55 backdrop-blur-sm" />
            <motion.div
              initial={{ y: 60, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ type: "spring", damping: 30, stiffness: 260 }}
              className="relative max-h-[94dvh] w-full max-w-3xl overflow-y-auto rounded-t-[28px] bg-paper shadow-2xl md:rounded-[32px]"
            >
              <button
                onClick={close}
                className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-white text-navy shadow-sm transition hover:rotate-90 hover:bg-orange hover:text-white"
                aria-label="Fermer le formulaire"
              >
                <X size={20} />
              </button>
              <QuoteForm key={state.n} preset={state.preset} compact />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </QuoteCtx.Provider>
  );
}
