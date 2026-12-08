import { HeartShape } from "@/components/ui/Brand";

const words = ["Vente", "Location", "Installation", "Formation", "Maintenance"];

/** Bandeau défilant des cinq expertises. */
export default function Marquee() {
  const row = [...words, ...words];
  return (
    <div className="relative overflow-hidden border-y border-navy/8 bg-white py-5" aria-label="Vente, location, installation, formation, maintenance">
      <div className="marquee flex w-max items-center gap-10" aria-hidden>
        {[...row, ...row].map((w, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-2xl font-semibold tracking-tight text-navy md:text-4xl">
            {w}
            <HeartShape className={`h-6 w-6 md:h-8 md:w-8 ${i % 5 === 2 ? "text-orange" : "text-cyan"}`} />
          </span>
        ))}
      </div>
    </div>
  );
}
