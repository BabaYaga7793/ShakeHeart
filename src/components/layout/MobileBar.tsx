"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useQuote } from "@/components/quote/QuoteContext";
import { CallAdvisor } from "@/components/contact/Advisor";

/** Barre d'action mobile : deux actions, jamais par-dessus le contenu (le body réserve sa hauteur). */
export default function MobileBar() {
  const { isOpen } = useQuote();
  if (isOpen) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-[55] border-t border-navy/10 bg-white/92 px-3 pt-2.5 backdrop-blur-xl md:hidden" style={{ paddingBottom: "calc(10px + env(safe-area-inset-bottom))" }}>
      <div className="grid grid-cols-[1.2fr_1fr] gap-2">
        <CallAdvisor variant="bar" context="Barre mobile" className="w-full" />
        <Link href="/location" className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-orange font-display font-semibold text-white active:scale-[.97]">
          <ShoppingBag size={18} /> Louer
        </Link>
      </div>
    </div>
  );
}
