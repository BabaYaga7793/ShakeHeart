# SHAKE Heart — site internet

Next.js 15 · React 19 · TypeScript · Tailwind CSS 4 · Motion · GSAP ScrollTrigger · Lucide.

## Démarrer

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

Déploiement conseillé : Vercel (la route `/api/devis` nécessite un environnement Node).

## Ce qui reste à configurer avant la mise en ligne

Tout se remplit dans **un seul fichier : `src/lib/site.ts`**. Tant qu'un champ est vide, le site affiche « [à compléter : …] » en surligné à l'endroit concerné.

```bash
npm run verifier   # liste ce qui manque encore
```

| Élément | Où | Détail |
|---|---|---|
| Identité légale | `site.ts` → `legal`, `address`, `phone` | Raison sociale, forme, capital, SIRET, ville du RCS, TVA, dirigeant, tribunal de commerce. Alimente mentions légales, CGL et confidentialité. |
| Ligne conseiller | `site.ts` → `advisor` | Numéro et horaires. Sans numéro, « Appeler un conseiller » ouvre la demande de rappel. |
| Conditions générales de location | `/conditions-generales-de-location` + `site.ts` → `terms` | Rédigées (14 articles). Préavis, reconduction, délai de signalement réglables dans `terms`. **À faire relire par un avocat ou l'expert-comptable**, puis `terms.validated: true` (retire le bandeau « projet »). |
| Formules de location | `src/lib/rental.ts` | Tarifs fixés. Confirmer la durée d'engagement (12 mois) et le contenu des formules, puis `validated: true`. Formation « sur devis » tant que `monthlyHT` vaut null. |
| Envoi des formulaires | Variables Netlify | `RESEND_API_KEY`, `QUOTE_FROM` (adresse d'un domaine vérifié chez Resend), `QUOTE_TO` (défaut societeshakeheart@gmail.com), `ADVISOR_EMAIL` (facultatif). |
| Paiement en ligne (facultatif) | `STRIPE_SECRET_KEY`, `SITE_URL` | Sinon la commande part par e-mail et SHAKE Heart envoie contrat et mandat SEPA. |
| Réglementation | `src/lib/content.ts` | Vérifier la parution de l'arrêté sur le seuil des ERP de 5e catégorie. |

Pages juridiques incluses : `/mentions-legales`, `/conditions-generales-de-location`, `/confidentialite`. Le site ne dépose aucun cookie ni ne charge de service tiers : aucun bandeau de consentement n'est nécessaire.

## Commande en ligne

- Seule la **location** se commande en ligne (`/location`), et uniquement par des professionnels : SIRET obligatoire, contrôlé côté client et côté serveur.
- L'achat reste sur devis (`/devis`).
- Le montant est toujours recalculé côté serveur à partir de `src/lib/rental.ts`.

## Contenus et visuels

- Photos produit détourées à partir des visuels fournis (`public/img/mindray-*.webp`). Le C1A est illustré par le boîtier commun à la gamme C (le C1A n'a pas d'écran — mention affichée sous la photo).
- Points interactifs placés uniquement sur la photo du BeneHeart C2 ouvert (écran, haut-parleur, bouton de choc, électrodes, capot).
- Caractéristiques techniques : brochure Mindray BeneHeart C2 (FR) et fiche technique BeneHeart C1A — liens en bas de chaque fiche.

## Animations et accessibilité

- `prefers-reduced-motion` respecté (Motion `reducedMotion="user"`, GSAP `matchMedia`, CSS).
- Défilement horizontal piloté au scroll uniquement sur ordinateur (≥ 1024 px) ; carrousel tactile natif sur mobile.
- Le contenu reste lisible et navigable sans animation. Lien d'évitement, focus visibles, onglets clavier (flèches) dans le sélecteur de secteurs.

## Prévisualisation statique

`node preview/build.mjs` génère `preview-dist/` : une version autonome (navigation par ancre) utilisée pour la prévisualisation en ligne. Elle n'est pas destinée à la production.

## Mise en ligne (Netlify, gratuit, usage commercial autorisé)

1. GitHub : créer un dépôt privé `shakeheart`, puis « uploading an existing file » et glisser le contenu de ce dossier (pas le dossier lui-même).
2. Netlify : « Add new site » → « Import an existing project » → GitHub → `shakeheart`. Laisser les réglages proposés → « Deploy ».
3. Resend (resend.com, gratuit jusqu'à 3 000 e-mails/mois) : Domains → « Add domain » → `shakeheart.fr`, ajouter les enregistrements DNS indiqués chez le registraire, attendre « Verified ». API Keys → créer une clé.
   Netlify → Site configuration → Environment variables : `RESEND_API_KEY`, `QUOTE_FROM` (ex. `SHAKE Heart <devis@shakeheart.fr>`), `QUOTE_TO`, `SITE_URL` (`https://www.shakeheart.fr`), puis « Trigger deploy ».
4. Netlify → Domain management → « Add a domain » → `shakeheart.fr` (www.shakeheart.fr en principal), suivre les instructions DNS chez le registraire. HTTPS est activé automatiquement.
5. Google Search Console : ajouter le domaine, valider (enregistrement DNS TXT), soumettre `https://www.shakeheart.fr/sitemap.xml`.
6. Tester : une demande de devis, une demande de rappel, une commande de location. Vérifier la réception sur societeshakeheart@gmail.com.

Le fichier `netlify.toml` fixe Node 20 : rien d'autre à régler.
