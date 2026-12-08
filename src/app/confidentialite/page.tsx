import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, Fill } from "@/components/legal/Legal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: "Quelles données SHAKE Heart collecte via son site, pourquoi, combien de temps et comment exercer vos droits.",
  alternates: { canonical: "/confidentialite" },
};

const toc = [
  { id: "responsable", label: "Responsable du traitement" },
  { id: "donnees", label: "Données collectées" },
  { id: "finalites", label: "Finalités et bases légales" },
  { id: "destinataires", label: "Destinataires" },
  { id: "durees", label: "Durées de conservation" },
  { id: "droits", label: "Vos droits" },
  { id: "cookies", label: "Cookies" },
];

export default function Page() {
  return (
    <LegalPage eyebrow="Données personnelles" title="Politique de confidentialité" updated="8 décembre 2026" toc={toc}
      intro={<p>Nous collectons uniquement ce qui est nécessaire pour vous répondre, vous louer un défibrillateur et le suivre. Rien n&apos;est revendu.</p>}>
      <div>
        <h2 id="responsable">1. Responsable du traitement</h2>
        <p><Fill v={site.legal.company} label="raison sociale" />, <Fill v={site.address} label="adresse du siège" />. Contact pour toute question sur vos données : <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
      </div>
      <div>
        <h2 id="donnees">2. Données collectées</h2>
        <ul>
          <li><b>Demande de devis :</b> besoin, type d&apos;établissement, nom, établissement, e-mail, téléphone (facultatif), code postal, message.</li>
          <li><b>Demande de rappel :</b> nom, téléphone, établissement (facultatif), créneau souhaité.</li>
          <li><b>Commande de location :</b> établissement, SIRET, adresse d&apos;installation, nom, e-mail, téléphone, formule et options choisies, mode de paiement.</li>
          <li><b>Paiement en ligne (s&apos;il est activé) :</b> les coordonnées bancaires sont saisies directement chez le prestataire de paiement ; SHAKE Heart n&apos;y a pas accès.</li>
        </ul>
        <p>Le site ne mesure pas l&apos;audience et ne trace pas votre navigation.</p>
      </div>
      <div>
        <h2 id="finalites">3. Finalités et bases légales</h2>
        <ul>
          <li>Répondre à une demande de devis ou de rappel : mesures précontractuelles prises à votre demande (art. 6.1.b du RGPD).</li>
          <li>Exécuter le contrat de location : installation, maintenance, consommables, facturation (art. 6.1.b).</li>
          <li>Conserver les pièces comptables : obligation légale (art. 6.1.c).</li>
          <li>Vous informer de nos offres liées à votre activité professionnelle : intérêt légitime (art. 6.1.f). Vous pouvez vous y opposer à tout moment.</li>
        </ul>
      </div>
      <div>
        <h2 id="destinataires">4. Destinataires</h2>
        <p>Vos données sont lues uniquement par l&apos;équipe SHAKE Heart. Elles transitent par des prestataires techniques qui agissent sur nos instructions :</p>
        <ul>
          <li><b>{site.host.name}</b> : hébergement du site (États-Unis).</li>
          <li><b>Resend</b> : envoi des e-mails de confirmation et de transmission des demandes (États-Unis).</li>
          <li><b>Stripe</b>, si le paiement en ligne est activé : gestion des prélèvements et paiements.</li>
        </ul>
        <p>Les transferts hors de l&apos;Union européenne sont encadrés par les garanties prévues par le RGPD (décision d&apos;adéquation ou clauses contractuelles types de la Commission européenne).</p>
      </div>
      <div>
        <h2 id="durees">5. Durées de conservation</h2>
        <ul>
          <li>Demande sans suite (prospect) : 3 ans à compter du dernier contact de votre part.</li>
          <li>Client : pendant toute la durée du contrat, puis 3 ans après sa fin pour vous informer de nos offres.</li>
          <li>Factures et pièces comptables : 10 ans (obligation légale).</li>
        </ul>
      </div>
      <div>
        <h2 id="droits">6. Vos droits</h2>
        <p>Vous pouvez demander l&apos;accès à vos données, leur rectification, leur effacement, la limitation de leur traitement, leur portabilité, et vous opposer à leur utilisation. Écrivez à <a href={`mailto:${site.email}`}>{site.email}</a> : nous répondons sous un mois. Si vous estimez que vos droits ne sont pas respectés, vous pouvez saisir la CNIL (<a href="https://www.cnil.fr/fr/plaintes" target="_blank" rel="noreferrer">cnil.fr/plaintes</a>).</p>
      </div>
      <div>
        <h2 id="cookies">7. Cookies</h2>
        <p>Ce site ne dépose aucun cookie de mesure d&apos;audience ou publicitaire. Les polices et la vidéo sont hébergées sur le site lui-même : aucun service tiers n&apos;est contacté pendant votre visite. C&apos;est pourquoi aucun bandeau de consentement ne s&apos;affiche.</p>
        <p>Voir aussi nos <Link href="/mentions-legales">mentions légales</Link>.</p>
      </div>
    </LegalPage>
  );
}
