/** Mise en page commune des pages juridiques. */
export function LegalPage({ eyebrow, title, updated, intro, toc, children }: {
  eyebrow: string;
  title: string;
  updated?: string;
  intro?: React.ReactNode;
  toc?: { id: string; label: string }[];
  children: React.ReactNode;
}) {
  return (
    <section className="container-x pb-24 pt-36 md:pt-44">
      <div className="grid gap-12 lg:grid-cols-[260px_minmax(0,1fr)]">
        <aside className="hidden lg:block">
          {toc && (
            <nav aria-label="Sommaire" className="sticky top-32 text-sm">
              <p className="eyebrow text-cyan">Sommaire</p>
              <ol className="mt-4 space-y-2 border-l border-navy/10">
                {toc.map((t) => (
                  <li key={t.id}><a href={`#${t.id}`} className="-ml-px block border-l-2 border-transparent pl-4 text-navy/70 transition hover:border-orange hover:text-navy">{t.label}</a></li>
                ))}
              </ol>
            </nav>
          )}
        </aside>
        <div className="max-w-3xl">
          <p className="eyebrow text-cyan">{eyebrow}</p>
          <h1 className="t-lg mt-4">{title}</h1>
          {updated && <p className="mt-3 text-sm text-navy/65">Version du {updated}</p>}
          {intro && <div className="mt-6 text-lg text-navy/75">{intro}</div>}
          <div className="legal mt-10 space-y-10 text-[1.02rem] leading-relaxed text-navy/85 [&_h2]:scroll-mt-28 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-navy [&_li]:mt-1.5 [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5 [&_a]:underline [&_a]:underline-offset-2">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Affiche une valeur de configuration, ou un repère visible si elle n'est pas encore renseignée. */
export function Fill({ v, label }: { v?: string | number | null; label: string }) {
  const s = v == null ? "" : String(v).trim();
  if (s) return <>{s}</>;
  return <mark className="rounded bg-orange/15 px-1.5 py-0.5 font-semibold text-[#b45309]">[à compléter : {label}]</mark>;
}
