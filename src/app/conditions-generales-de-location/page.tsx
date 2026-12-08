import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, Fill } from "@/components/legal/Legal";
import { site, terms } from "@/lib/site";
import { rental, eur } from "@/lib/rental";

export const metadata: Metadata = {
  title: "Conditions générales de location",
  description: "Conditions de location des défibrillateurs Mindray BeneHeart C1A et C2 proposées par SHAKE Heart aux professionnels.",
  alternates: { canonical: "/conditions-generales-de-location" },
};

const toc = [
  { id: "objet", label: "1. Objet et clients" },
  { id: "formules", label: "2. Formules" },
  { id: "commande", label: "3. Commande" },
  { id: "duree", label: "4. Durée" },
  { id: "prix", label: "5. Prix et paiement" },
  { id: "livraison", label: "6. Livraison et installation" },
  { id: "propriete", label: "7. Propriété" },
  { id: "obligations", label: "8. Vos obligations" },
  { id: "maintenance", label: "9. Maintenance et consommables" },
  { id: "panne", label: "10. Panne et utilisation" },
  { id: "responsabilite", label: "11. Responsabilité et assurance" },
  { id: "resiliation", label: "12. Fin du contrat" },
  { id: "donnees", label: "13. Données personnelles" },
  { id: "litiges", label: "14. Droit applicable" },
];

const name = (m: string) => (m === "beneheart-c1a" ? "BeneHeart C1A" : "BeneHeart C2");

export default function Page() {
  const l = site.legal;
  const [ess, tc] = rental.formulas;
  return (
    <LegalPage eyebrow="Location professionnelle" title="Conditions générales de location" updated={terms.version} toc={toc}
      intro={!terms.validated ? (
        <p className="rounded-2xl border border-orange/30 bg-orange/10 p-4 text-base text-navy">
          Projet de conditions en attente de validation. Ce texte entrera en vigueur une fois relu et validé par SHAKE Heart.
        </p>
      ) : undefined}>
      <div>
        <h2 id="objet">1. Objet et clients concernés</h2>
        <p>Les présentes conditions régissent la location de défibrillateurs automatisés externes Mindray BeneHeart C1A et C2 (ci-après « l&apos;appareil ») par <Fill v={l.company} label="raison sociale" />, <Fill v={l.form} label="forme juridique" />, SIRET <Fill v={l.siret} label="SIRET" />, dont le siège est <Fill v={site.address} label="adresse du siège" /> (ci-après « SHAKE Heart »).</p>
        <p>La location est réservée aux professionnels : entreprises, commerces, associations, collectivités et établissements recevant du public. Le client (ci-après « le locataire ») fournit un numéro SIRET valide lors de la commande. Aucune location n&apos;est consentie à un particulier.</p>
        <p>Toute commande vaut acceptation des présentes conditions, qui prévalent sur les conditions d&apos;achat du locataire, sauf accord écrit contraire.</p>
      </div>

      <div>
        <h2 id="formules">2. Formules proposées</h2>
        <p>Deux formules sont proposées. La maintenance de l&apos;appareil est incluse dans les deux.</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {[ess, tc].map((f) => (
            <div key={f.key} className="rounded-2xl border border-navy/10 bg-white p-5">
              <p className="font-display text-lg font-bold text-navy">{f.name}</p>
              <p className="mt-1 text-sm text-navy/65">
                {Object.entries(f.prices).map(([m, p]) => `${name(m)} : ${eur(p)} HT/mois`).join(" · ")}
              </p>
              <ul className="text-sm">
                {f.includes.map((i) => <li key={i}>{i}</li>)}
                {f.excludes.map((i) => <li key={i} className="text-navy/60">Non inclus : {i.replace(/ : payante?$/, "")}</li>)}
              </ul>
            </div>
          ))}
        </div>
        <p>Pour la formule {ess.name}, l&apos;installation sur place et le remplacement des électrodes et de la batterie sont facturés selon le tarif communiqué au locataire avant toute intervention.</p>
        <p>La formation des équipes aux gestes qui sauvent est proposée en option, sur devis.</p>
      </div>

      <div>
        <h2 id="commande">3. Commande</h2>
        <p>La commande est passée en ligne ou auprès d&apos;un conseiller. Elle précise le modèle, la formule, le nombre d&apos;appareils, les options et l&apos;adresse d&apos;installation. SHAKE Heart confirme la commande par e-mail. Le contrat est formé à réception de cette confirmation.</p>
        <p>SHAKE Heart peut refuser une commande, notamment si le locataire n&apos;est pas un professionnel ou en cas de litige de paiement antérieur.</p>
      </div>

      <div>
        <h2 id="duree">4. Durée</h2>
        <p>Le contrat est conclu pour une durée ferme de {rental.engagementMonths} mois, à compter de la livraison de l&apos;appareil (formule {ess.name}) ou de son installation (formule {tc.name}).</p>
        <p>À l&apos;issue de cette période, il est reconduit tacitement par périodes de {terms.renewalMonths} mois, sauf résiliation par l&apos;une des parties notifiée par écrit (e-mail avec accusé de réception ou lettre recommandée) au moins {terms.noticeMonths} mois avant l&apos;échéance.</p>
      </div>

      <div>
        <h2 id="prix">5. Prix et paiement</h2>
        <p>Les loyers sont exprimés hors taxes ; la TVA au taux en vigueur ({Math.round(rental.vat * 100)} % à ce jour) s&apos;y ajoute. Ils sont payables mensuellement, d&apos;avance, par prélèvement SEPA ou par tout autre moyen accepté par SHAKE Heart. Une facture est émise pour chaque échéance.</p>
        <p>Les loyers peuvent être révisés une fois par an, à la date anniversaire du contrat, après information du locataire au moins deux mois à l&apos;avance. Le locataire qui refuse la révision peut résilier le contrat à cette date anniversaire.</p>
        <p>En cas de retard de paiement, des pénalités sont exigibles de plein droit, au taux de la Banque centrale européenne majoré de 10 points, sans pouvoir être inférieures à trois fois le taux d&apos;intérêt légal. Une indemnité forfaitaire de 40 € pour frais de recouvrement est également due (articles L441-10 et D441-5 du Code de commerce). Après mise en demeure restée sans effet pendant quinze jours, SHAKE Heart peut suspendre ses prestations puis résilier le contrat.</p>
      </div>

      <div>
        <h2 id="livraison">6. Livraison et installation</h2>
        <p>L&apos;appareil est livré à l&apos;adresse indiquée, avec ses électrodes et sa batterie. Dans la formule {tc.name}, un technicien l&apos;installe sur place et vérifie son bon fonctionnement. Dans la formule {ess.name}, le locataire l&apos;installe lui-même ou demande une installation payante.</p>
        <p>Les délais communiqués sont indicatifs. Le locataire vérifie l&apos;appareil à la réception et signale toute anomalie dans les {terms.useReportHours} heures.</p>
      </div>

      <div>
        <h2 id="propriete">7. Propriété</h2>
        <p>L&apos;appareil reste la propriété de SHAKE Heart pendant toute la durée du contrat. Le locataire ne peut ni le vendre, ni le prêter, ni le sous-louer, ni le déplacer hors du site d&apos;installation sans accord écrit. Il informe SHAKE Heart de toute saisie ou réclamation d&apos;un tiers.</p>
      </div>

      <div>
        <h2 id="obligations">8. Obligations du locataire</h2>
        <ul>
          <li>Placer l&apos;appareil dans un endroit visible, accessible en permanence et signalé.</li>
          <li>Effectuer la déclaration du défibrillateur dans la base nationale Géo&apos;DAE, avec l&apos;aide de SHAKE Heart dans la formule {tc.name}.</li>
          <li>Contrôler visuellement l&apos;indicateur d&apos;état de l&apos;appareil et signaler sans délai tout voyant d&apos;alerte ou dommage.</li>
          <li>Utiliser l&apos;appareil conformément à sa notice et le protéger du vol, des chocs et des intempéries.</li>
          <li>Laisser le technicien accéder à l&apos;appareil pour la maintenance.</li>
        </ul>
      </div>

      <div>
        <h2 id="maintenance">9. Maintenance et consommables</h2>
        <p>SHAKE Heart assure la maintenance de l&apos;appareil selon les recommandations du fabricant et la réglementation applicable aux défibrillateurs, dans les deux formules.</p>
        <p>Formule {tc.name} : les électrodes et la batterie sont remplacées sans frais à leur date de péremption ou après utilisation. Formule {ess.name} : elles sont facturées au locataire. SHAKE Heart prévient le locataire avant leur date de péremption.</p>
      </div>

      <div>
        <h2 id="panne">10. Panne, utilisation et remplacement</h2>
        <p>Le locataire signale toute panne dès qu&apos;il la constate. Dans la formule {tc.name}, un appareil de remplacement est mis à disposition pendant la réparation. Dans la formule {ess.name}, l&apos;appareil est réparé ou remplacé dans les meilleurs délais, sans appareil de prêt.</p>
        <p>Après toute utilisation de l&apos;appareil sur une victime, le locataire prévient SHAKE Heart dans les {terms.useReportHours} heures, afin que l&apos;appareil soit contrôlé et remis en état de fonctionner.</p>
        <p>Les réparations rendues nécessaires par une mauvaise utilisation, une chute, un acte de vandalisme ou un vol sont à la charge du locataire.</p>
      </div>

      <div>
        <h2 id="responsabilite">11. Responsabilité et assurance</h2>
        <p>Le locataire a la garde de l&apos;appareil dès sa livraison. Il l&apos;assure contre le vol, la perte et la détérioration et peut en justifier sur demande.</p>
        <p>SHAKE Heart répond de la conformité et de la maintenance de l&apos;appareil. Elle n&apos;est pas responsable des conséquences d&apos;une intervention de secours, de l&apos;état de santé de la victime, ni d&apos;un défaut d&apos;accès à l&apos;appareil imputable au locataire.</p>
        <p>Aucune des parties n&apos;est responsable d&apos;un manquement causé par un cas de force majeure au sens de l&apos;article 1218 du Code civil.</p>
      </div>

      <div>
        <h2 id="resiliation">12. Fin du contrat et restitution</h2>
        <p>En cas de manquement grave de l&apos;une des parties, non corrigé quinze jours après mise en demeure, l&apos;autre partie peut résilier le contrat. Si la résiliation intervient pendant la période ferme du fait du locataire, les loyers restant dus jusqu&apos;à son terme deviennent exigibles.</p>
        <p>À la fin du contrat, l&apos;appareil est restitué complet et en bon état, hors usure normale, selon les modalités indiquées par SHAKE Heart. Un appareil non restitué ou rendu endommagé est facturé à sa valeur de remplacement ou au coût de remise en état.</p>
      </div>

      <div>
        <h2 id="donnees">13. Données personnelles</h2>
        <p>Les données transmises lors de la commande servent à exécuter le contrat. Leur traitement est décrit dans notre <Link href="/confidentialite">politique de confidentialité</Link>.</p>
      </div>

      <div>
        <h2 id="litiges">14. Droit applicable et litiges</h2>
        <p>Les présentes conditions sont soumises au droit français. Les parties recherchent d&apos;abord une solution amiable. À défaut, tout litige relève du tribunal de commerce de <Fill v={l.court} label="ville du tribunal de commerce" />.</p>
        <p>Contact : <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
      </div>
    </LegalPage>
  );
}
