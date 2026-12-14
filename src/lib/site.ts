/**
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║  FICHIER UNIQUE À COMPLÉTER AVANT LA MISE EN LIGNE               ║
 * ║  Remplissez chaque "" puis lancez :  npm run verifier            ║
 * ║  La commande liste tout ce qui manque encore.                    ║
 * ╚══════════════════════════════════════════════════════════════════╝
 * Les champs vides s'affichent sur le site sous la forme « [à compléter : …] ».
 */
export const site = {
  name: "SHAKE Heart",
  tagline: "La sécurité au cœur de chaque lieu.",
  since: 2019,
  email: "societeshakeheart@gmail.com",
  url: "https://www.shakeheart.fr",
  /** Téléphone de l'entreprise, format international : "+33612345678" */
  phone: "",
  /** Le même, tel qu'affiché : "06 12 34 56 78" */
  phoneDisplay: "",
  /** Adresse du siège : "12 rue Exemple, 77000 Melun" */
  address: "",
  /** Zone d'intervention : "Seine-et-Marne et Île-de-France" */
  area: "",
  legal: {
    /** Raison sociale exacte (extrait Kbis) : "SHAKE HEART SAS" */
    company: "",
    /** Forme juridique : "SAS", "SARL", "EURL", "Entreprise individuelle"… */
    form: "",
    /** Capital social, pour une société : "1 000 €" (laisser vide pour une entreprise individuelle) */
    capital: "",
    /** SIRET (14 chiffres) */
    siret: "",
    /** Ville du greffe RCS : "Melun" */
    rcsCity: "",
    /** N° de TVA intracommunautaire : "FR12345678901" */
    vat: "",
    /** Directeur de la publication (nom et prénom du dirigeant) */
    director: "",
    /** Tribunal compétent en cas de litige : "Tribunal de commerce de Melun" */
    court: "",
  },
  /** Hébergeur (Netlify, déjà renseigné). */
  host: {
    name: "Netlify, Inc.",
    address: "101 2nd Street, Suite 575, San Francisco, CA 94105, États-Unis",
    url: "https://www.netlify.com",
  },
} as const;

export const hasPhone = site.phone.trim().length > 0;

/** Ligne conseiller affichée sur le site (« Appeler un conseiller »). */
export const advisor = {
  role: "Conseiller SHAKE Heart",
  /** Numéro du conseiller, format international : "+33612345678". Vide = le bouton ouvre la demande de rappel. */
  phone: "",
  /** Le même, tel qu'affiché : "06 12 34 56 78" */
  phoneDisplay: "",
  /** Horaires : "Du lundi au vendredi, 9 h – 18 h" */
  hours: "",
  /** Facultatif — photo : "/img/conseiller.webp" */
  photo: "",
};
export const hasAdvisorPhone = advisor.phone.trim().length > 0;

/**
 * Conditions de location — valeurs reprises dans les CGL.
 * Ce sont des propositions : faites-les valider (juriste ou expert-comptable) puis passez `validated` à true.
 */
export const terms = {
  validated: false,
  /** Préavis de non-reconduction avant la fin d'une période, en mois */
  noticeMonths: 1,
  /** Durée de chaque reconduction tacite, en mois */
  renewalMonths: 12,
  /** Délai pour signaler l'utilisation de l'appareil, en heures */
  useReportHours: 48,
  /** Date de la version des CGL affichée */
  version: "8 décembre 2026",
};

export const nav = [
  { label: "Défibrillateurs", href: "/defibrillateurs", mega: "products" as const },
  { label: "Location", href: "/location" },
  { label: "Nos solutions", href: "/solutions", mega: "services" as const },
  { label: "Votre établissement", href: "/#secteurs" },
  { label: "Réglementation", href: "/reglementation" },
  { label: "À propos", href: "/a-propos" },
];
