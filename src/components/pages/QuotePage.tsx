"use client";

import Image from "next/image";
import { Mail, Phone } from "lucide-react";
import QuoteForm from "@/components/quote/QuoteForm";
import { site, hasPhone } from "@/lib/site";

export default function QuotePage() {
  return (
    <section className="container-x grid gap-8 pb-20 pt-32 md:pt-40 lg:grid-cols-[0.8fr_1.2fr]">
      <aside className="relative hidden overflow-hidden rounded-[34px] bg-navy text-white lg:block">
        <Image src="/img/scene-cabinet-wood.webp" alt="" fill sizes="35vw" className="object-cover opacity-55" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-10">
          <p className="t-md">Une réponse claire, sans engagement.</p>
          <ul className="mt-6 space-y-3 text-white/85">
            <li className="flex items-center gap-3"><Mail size={18} className="text-orange" /> {site.email}</li>
            {hasPhone && <li className="flex items-center gap-3"><Phone size={18} className="text-orange" /> {site.phoneDisplay}</li>}
          </ul>
        </div>
      </aside>
      <div className="rounded-[34px] bg-white shadow-[0_30px_80px_-50px_rgba(7,51,79,.5)]">
        <QuoteForm />
      </div>
    </section>
  );
}
