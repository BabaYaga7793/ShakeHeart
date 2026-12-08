import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, Fill } from "@/components/legal/Legal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Mentions légales",
  alternates: { canonical: "/mentions-legales" },
};

export default function Page() {
  const l = site.legal;
  return (
    <LegalPage eyebrow="Informations légales" title="Mentions légales">
      <div>
        <h2 id="editeur">Éditeur du site</h2>
        <p>
          <Fill v={l.company} label="raison sociale" />, <Fill v={l.form} label="forme juridique" />
          {l.capital ? <> au capital de {l.capital}</> : null}
          <br />Siège social : <Fill v={site.address} label="adresse du siège" />
          <br />SIRET : <Fill v={l.siret} label="SIRET" /> · RCS <Fill v={l.rcsCity} label="ville du greffe" />
          <br />N° de TVA intracommunautaire : <Fill v={l.vat} label="numéro de TVA" />
          <br />Téléphone : <Fill v={site.phoneDisplay} label="téléphone" /> · E-mail : <a href={`mailto:${site.email}`}>{site.email}</a>
          <br />Directeur de la publication : <Fill v={l.director} label="nom du dirigeant" />
        </p>
      </div>
      <div>
        <h2 id="hebergeur">Hébergeur</h2>
        <p>{site.host.name}<br />{site.host.address}<br /><a href={site.host.url} target="_blank" rel="noreferrer">{site.host.url}</a></p>
      </div>
      <div>
        <h2 id="conditions">Conditions de location</h2>
        <p>La location en ligne est réservée aux professionnels et régie par nos <Link href="/conditions-generales-de-location">conditions générales de location</Link>.</p>
      </div>
      <div>
        <h2 id="donnees">Données personnelles et cookies</h2>
        <p>Le traitement des informations saisies dans nos formulaires est décrit dans notre <Link href="/confidentialite">politique de confidentialité</Link>. Ce site ne dépose aucun cookie de mesure d&apos;audience ou publicitaire, et ne charge aucun contenu tiers (vidéo, police, statistiques) depuis un autre site.</p>
      </div>
      <div>
        <h2 id="propriete">Propriété intellectuelle</h2>
        <p>Les textes, visuels, la vidéo et l&apos;identité graphique de SHAKE Heart sont protégés. Toute reproduction sans autorisation écrite est interdite. Mindray et BeneHeart sont des marques de Shenzhen Mindray Bio-Medical Electronics Co., Ltd. ; les photographies des appareils et les caractéristiques techniques proviennent de la documentation du fabricant.</p>
      </div>
      <div>
        <h2 id="information">Information</h2>
        <p>Les contenus sur la réglementation et les gestes de premiers secours sont fournis à titre d&apos;information générale. Ils ne remplacent ni un conseil juridique ni une formation aux gestes qui sauvent.</p>
      </div>
    </LegalPage>
  );
}
