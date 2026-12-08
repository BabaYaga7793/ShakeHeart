import Cta from "@/components/ui/Cta";

export default function NotFound() {
  return (
    <section className="container-x pb-24 pt-40 md:pt-52">
      <p className="eyebrow text-cyan">Erreur 404</p>
      <h1 className="t-xl mt-4 max-w-[14ch]">Cette page a perdu le <span className="text-orange">rythme</span>.</h1>
      <div className="mt-8"><Cta href="/" variant="dark">Revenir à l&apos;accueil</Cta></div>
    </section>
  );
}
