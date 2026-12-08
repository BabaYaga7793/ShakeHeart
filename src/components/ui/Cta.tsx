"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useQuote } from "@/components/quote/QuoteContext";
import type { QuotePreset } from "@/components/quote/QuoteForm";

type Variant = "primary" | "dark" | "ghost" | "light" | "outline-light";

const base =
  "group relative inline-flex min-h-12 select-none whitespace-nowrap items-center justify-center gap-3 overflow-hidden rounded-full px-6 py-3.5 font-display text-[0.98rem] font-semibold leading-none tracking-[-0.01em] transition-[transform,box-shadow,color,background-color,border-color] duration-300 active:scale-[0.96] sm:px-7";

const styles: Record<Variant, string> = {
  primary: "bg-orange text-white shadow-[0_14px_34px_-14px_rgba(255,134,38,.95)] hover:shadow-[0_18px_40px_-12px_rgba(255,134,38,1)]",
  dark: "bg-navy text-white hover:shadow-[0_18px_40px_-16px_rgba(7,51,79,.8)]",
  ghost: "border border-navy/15 bg-white/60 text-navy backdrop-blur hover:border-navy",
  light: "bg-white text-navy hover:text-white",
  "outline-light": "border border-white/30 text-white hover:border-white",
};

const fill: Record<Variant, string> = {
  primary: "bg-orange-deep",
  dark: "bg-cyan",
  ghost: "bg-navy/5",
  light: "bg-orange",
  "outline-light": "bg-white/10",
};

type Props = {
  children: React.ReactNode;
  variant?: Variant;
  href?: string;
  quote?: QuotePreset | true;
  arrow?: boolean;
  className?: string;
  external?: boolean;
};

export default function Cta({ children, variant = "primary", href, quote, arrow = true, className = "", external }: Props) {
  const { open } = useQuote();
  const inner = (
    <>
      <span aria-hidden className={`absolute inset-0 -z-0 origin-bottom scale-y-0 rounded-full transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-y-100 ${fill[variant]}`} />
      <span className="relative z-10">{children}</span>
      {arrow && (
        <span className="relative z-10 -mr-1 grid h-7 w-7 place-items-center overflow-hidden rounded-full bg-white/15">
          <ArrowRight size={16} className="transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-[140%]" />
          <ArrowRight size={16} className="absolute -translate-x-[140%] transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-0" />
        </span>
      )}
    </>
  );
  const cls = `${base} ${styles[variant]} ${className}`;

  if (quote) {
    return (
      <button type="button" className={cls} onClick={() => open(quote === true ? undefined : quote)}>
        {inner}
      </button>
    );
  }
  if (external) return <a href={href} className={cls} target="_blank" rel="noreferrer">{inner}</a>;
  return <Link href={href ?? "/"} className={cls}>{inner}</Link>;
}
