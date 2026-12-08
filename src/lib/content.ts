export type ServiceKey = "vente" | "location" | "installation" | "formation" | "maintenance";

export const services: {
  key: ServiceKey;
  title: string;
  lead: string;
  text: string;
  points: string[];
  cta: string;
  image?: string;
}[] = [
  {
    key: "vente",
    title: "Vente",
    lead: "Le bon appareil, pas le plus cher.",
    text: "Nous vous aidons à choisir entre le BeneHeart C1A et le C2, en version semi-automatique ou entièrement automatique, selon votre lieu et les personnes qui l'utiliseront.",
    points: ["Conseil sur le modèle et la version", "Accessoires : boîtier, signalétique, kit de secours", "Devis clair, en euros HT"],
    cta: "Trouver mon défibrillateur",
    image: "/img/scene-banner-product.webp",
  },
  {
    key: "location",
    title: "Location",
    lead: "Équipé, sans immobiliser votre budget.",
    text: "Deux formules à commander en ligne : Essentiel (dès 35 € HT/mois), maintenance comprise, ou Tout compris (dès 45 € HT/mois) avec en plus l'installation, les électrodes et batteries de remplacement, l'aide Géo'DAE et un appareil de remplacement en cas de panne. Réservé aux professionnels.",
    points: ["Pas d'investissement de départ", "Formule adaptée à votre durée d'engagement", "Idéale pour un site temporaire ou un budget annuel"],
    cta: "Louer en ligne",
  },
  {
    key: "installation",
    title: "Installation",
    lead: "Visible, accessible, au bon endroit.",
    text: "Choix de l'emplacement, pose du boîtier mural et de la signalétique, accompagnement pour la déclaration de l'appareil dans la base nationale Géo'DAE.",
    points: ["Étude de l'emplacement", "Pose du boîtier et de la signalétique", "Aide à la déclaration Géo'DAE"],
    cta: "Organiser une installation",
    image: "/img/scene-cabinet-wood.webp",
  },
  {
    key: "formation",
    title: "Formation",
    lead: "Des équipes prêtes à agir.",
    text: "Une sensibilisation pratique pour que vos équipes sachent alerter, masser et utiliser le défibrillateur sans hésiter.",
    points: ["Alerter, masser, défibriller", "Mises en situation sur votre lieu", "Contenu adapté à votre public"],
    cta: "Former mes équipes",
    image: "/img/scene-cabinet-steps.webp",
  },
  {
    key: "maintenance",
    title: "Maintenance",
    lead: "Un appareil prêt le jour où il le faut.",
    text: "Le propriétaire d'un DAE doit veiller à sa maintenance. Nous suivons les dates de péremption des électrodes et de la batterie et intervenons quand il le faut.",
    points: ["Suivi des consommables", "Vérifications périodiques", "Remplacement des électrodes et batteries"],
    cta: "Faire entretenir mon défibrillateur",
    image: "/img/pack-signage.webp",
  },
];

export type Source = { label: string; url: string };

export const legalSources = {
  decret2018: {
    label: "Décret n° 2018-1186 du 19 décembre 2018 relatif aux DAE (Légifrance)",
    url: "https://www.legifrance.gouv.fr/eli/decret/2018/12/19/SSAP1832210D/jo/texte",
  },
  decret2025: {
    label: "Décret n° 2025-1167 du 5 décembre 2025 (Légifrance)",
    url: "https://www.legifrance.gouv.fr/eli/decret/2025/12/5/2025-1167/jo/texte",
  },
  ansm: {
    label: "ANSM — Défibrillateurs automatisés externes",
    url: "https://ansm.sante.fr/dossiers-thematiques/defibrillateurs-cardiaques-externes",
  },
  geodae: { label: "Géo'DAE — base nationale des défibrillateurs", url: "https://geodae.atlasante.fr/" },
  amf: {
    label: "AMF — DAE : obligations des communes",
    url: "https://www.amf.asso.fr/documents-defibrillateurs-automatises-externes--obligations-communes/43369",
  },
} satisfies Record<string, Source>;

export type Sector = {
  key: string;
  label: string;
  question: string;
  intro: string;
  image: string;
  needs: string[];
  services: ServiceKey[];
  product: "beneheart-c1a" | "beneheart-c2";
  cta: string;
  rule: string;
  sources: Source[];
};

export const sectors: Sector[] = [
  {
    key: "entreprises",
    label: "Entreprises",
    question: "Vous dirigez une entreprise ?",
    intro: "Bureaux, ateliers, commerces : un défibrillateur bien placé protège vos salariés, vos clients et vos visiteurs.",
    image: "/img/secteur-entreprises.webp",
    needs: ["Un emplacement connu de tous", "Des salariés qui osent agir", "Zéro suivi à gérer en interne"],
    services: ["vente", "location", "formation", "maintenance"],
    product: "beneheart-c1a",
    cta: "Équiper mon entreprise",
    rule: "Si vos locaux accueillent du public (ERP de catégorie 1 à 4), l'équipement est obligatoire. Pour des bureaux non ouverts au public, il reste fortement recommandé.",
    sources: [legalSources.decret2018, legalSources.ansm],
  },
  {
    key: "collectivites",
    label: "Collectivités",
    question: "Vous représentez une collectivité ?",
    intro: "Mairies, salles polyvalentes, équipements sportifs : plusieurs lieux, plusieurs appareils, un seul interlocuteur.",
    image: "/img/secteur-collectivites.webp",
    needs: ["Un parc d'appareils sur plusieurs sites", "Un suivi centralisé des consommables", "La déclaration dans Géo'DAE"],
    services: ["vente", "installation", "maintenance", "formation"],
    product: "beneheart-c1a",
    cta: "Équiper ma commune",
    rule: "Les ERP de catégorie 1 à 4 doivent être équipés, ainsi que certains ERP de catégorie 5 (équipements sportifs clos et couverts notamment).",
    sources: [legalSources.decret2018, legalSources.amf, legalSources.geodae],
  },
  {
    key: "scolaire",
    label: "Établissements scolaires",
    question: "Vous gérez un établissement scolaire ?",
    intro: "Élèves, enseignants, parents, public des événements : un appareil adapté aux adultes comme aux enfants.",
    image: "/img/secteur-scolaire.webp",
    needs: ["Électrodes adulte / enfant", "Un appareil simple pour tous", "Sensibiliser le personnel"],
    services: ["vente", "installation", "formation", "maintenance"],
    product: "beneheart-c2",
    cta: "Équiper mon établissement scolaire",
    rule: "Les établissements scolaires classés ERP de catégorie 1 à 4 sont soumis à l'obligation d'équipement.",
    sources: [legalSources.decret2018, legalSources.ansm],
  },
  {
    key: "sport",
    label: "Salles de sport",
    question: "Vous dirigez une salle de sport ?",
    intro: "L'effort intense fait partie de votre quotidien. Votre défibrillateur doit être à portée de main, à chaque créneau.",
    image: "/img/secteur-sport.webp",
    needs: ["Un appareil visible depuis les plateaux", "Un coach formé à chaque créneau", "Un guidage clair dans le bruit"],
    services: ["vente", "location", "formation", "maintenance"],
    product: "beneheart-c2",
    cta: "Équiper ma salle de sport",
    rule: "Les établissements sportifs clos et couverts sont visés, y compris en catégorie 5, depuis le 1er janvier 2022.",
    sources: [legalSources.decret2018, legalSources.decret2025],
  },
  {
    key: "danse-jeux",
    label: "Salles de danse et de jeux",
    question: "Vous gérez une salle de danse ou de jeux ?",
    intro: "Des lieux de rassemblement où le public reste longtemps. Le décret du 5 décembre 2025 les ajoute à la liste des ERP de catégorie 5 concernés.",
    image: "/img/secteur-danse-jeux.webp",
    needs: ["Anticiper la nouvelle obligation", "Un appareil accessible pendant l'ouverture", "Un personnel sensibilisé"],
    services: ["vente", "location", "installation", "formation"],
    product: "beneheart-c1a",
    cta: "Vérifier mes obligations",
    rule: "Le décret n° 2025-1167 ajoute les établissements de danse et les salles de jeux de catégorie 5, implantés plus de trois mois, au-delà d'un seuil de fréquentation fixé par arrêté. Vérifiez la parution de cet arrêté.",
    sources: [legalSources.decret2025, legalSources.amf],
  },
  {
    key: "ehpad-esat",
    label: "EHPAD et ESAT",
    question: "Vous dirigez un EHPAD ou un ESAT ?",
    intro: "Résidents, travailleurs, familles, soignants : un public à protéger en priorité, avec des équipes à rassurer.",
    image: "/img/secteur-ehpad.webp",
    needs: ["Un guidage visuel et vocal", "Un appareil toujours opérationnel", "Des équipes formées sur chaque roulement"],
    services: ["vente", "installation", "formation", "maintenance"],
    product: "beneheart-c2",
    cta: "Équiper mon établissement",
    rule: "Les structures d'accueil pour personnes âgées ou handicapées sont concernées, y compris en catégorie 5, depuis le 1er janvier 2022. La situation de chaque ESAT dépend de son classement ERP.",
    sources: [legalSources.decret2018, legalSources.ansm],
  },
];
