import Image from "next/image";

/** Logo officiel SHAKE Heart (main + cœur, puis mot-symbole). */
export function Logo({ compact = false, className = "" }: { compact?: boolean; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Image src="/img/logo-mark.png" alt="" width={120} height={98} priority className={`w-auto transition-all duration-500 ${compact ? "h-8" : "h-10"}`} />
      <Image src="/img/logo-wordmark.png" alt="SHAKE Heart" width={901} height={187} priority className={`w-auto transition-all duration-500 ${compact ? "h-[18px]" : "h-[22px]"}`} />
    </span>
  );
}

/** Forme organique inspirée du cœur du logo. */
export function HeartShape({ className = "", fill = "currentColor" }: { className?: string; fill?: string }) {
  return (
    <svg viewBox="0 0 400 380" className={className} aria-hidden>
      <path
        fill={fill}
        d="M215 18c-46-10-88 18-104 70-22 72-30 160-14 246 4 22 24 36 46 30 74-20 164-62 214-128 38-50 46-116 6-150-30-26-70-22-96-2-6-34-22-58-52-66z"
      />
    </svg>
  );
}

/** Courbe inspirée de la main du logo. */
export function HandShape({ className = "", fill = "currentColor" }: { className?: string; fill?: string }) {
  return (
    <svg viewBox="0 0 900 300" className={className} aria-hidden>
      <path
        fill={fill}
        d="M0 300c60-90 150-170 300-196 120-20 210 6 330-30 70-22 150-60 230-74 26-4 46 18 34 42-40 78-130 150-250 196-150 58-330 74-520 62z"
      />
    </svg>
  );
}
