/**
 * Fiches produits Mindray BeneHeart.
 * Caractéristiques relevées sur les documentations constructeur (sources en bas de fichier).
 * Prix : à renseigner en euros HT dans `priceHT`. `null` = affichage « Tarif sur devis ».
 */
export type Spec = { label: string; value: string };
export type Hotspot = { x: number; y: number; title: string; text: string };

export type Product = {
  slug: "beneheart-c1a" | "beneheart-c2";
  model: string;
  short: string;
  pitch: string;
  priceHT: number | null;
  image: string;
  imageAlt: string;
  imageNote?: string;
  altImage?: string;
  /** Vignette (capot fermé), utilisée dans les menus et comparatifs */
  thumb: string;
  /** Largeur/hauteur de la photo principale, pour placer les points interactifs */
  imageRatio: string;
  highlights: string[];
  keyFigures: { value: string; unit: string; label: string }[];
  specs: Spec[];
  hotspots?: Hotspot[];
  idealFor: string[];
};

export const products: Product[] = [
  {
    slug: "beneheart-c1a",
    model: "BeneHeart C1A",
    short: "L'essentiel, sans compromis.",
    pitch:
      "Un DAE compact, guidé par la voix, pensé pour être utilisé par n'importe quel témoin. Disponible en version semi-automatique ou entièrement automatique.",
    priceHT: null,
    image: "/img/c1a-open.webp",
    imageAlt: "Défibrillateur Mindray BeneHeart C1A ouvert : capot orange, consignes illustrées et électrodes préconnectées",
    altImage: "/img/c1a-closed.webp",
    thumb: "/img/c1a-closed.webp",
    imageRatio: "794/829",
    highlights: [
      "Guidage vocal pas à pas",
      "Consignes illustrées sur la face avant",
      "Version semi-automatique ou entièrement automatique",
      "Électrodes adulte/enfant préconnectées",
      "Résistant à l'eau et à la poussière (IP55)",
    ],
    keyFigures: [
      { value: "< 8", unit: "s", label: "pour être prêt à délivrer le premier choc" },
      { value: "360", unit: "J", label: "énergie biphasique maximale" },
      { value: "2,0", unit: "kg", label: "batterie comprise" },
    ],
    specs: [
      { label: "Type", value: "DAE semi-automatique ou entièrement automatique" },
      { label: "Écran", value: "Non : consignes illustrées en face avant et guidage vocal" },
      { label: "Onde", value: "Biphasique exponentielle tronquée, compensée en impédance" },
      { label: "Énergie adulte", value: "200 – 300 – 360 J (par défaut)" },
      { label: "Énergie enfant", value: "50 – 70 – 100 J (par défaut)" },
      { label: "Prêt à choquer", value: "< 8 s à 200 J (technologie QShock)" },
      { label: "Dimensions", value: "210 × 286 × 78 mm" },
      { label: "Poids", value: "2,0 kg, batterie comprise" },
      { label: "Protection", value: "IP55 — chute testée à 1,5 m" },
      { label: "Batterie", value: "Lithium, jusqu'à 5 ans en veille (autotest quotidien)" },
      { label: "Électrodes", value: "Adulte/enfant, préconnectées, 5 ans" },
      { label: "Autotests", value: "Quotidien, hebdomadaire, mensuel, trimestriel" },
      { label: "Langues", value: "Jusqu'à 3 langues selon configuration" },
      { label: "Température d'utilisation", value: "−5 °C à 50 °C" },
    ],
    hotspots: [
      { x: 73, y: 60, title: "Consignes illustrées", text: "Les gestes à faire sont dessinés sur la face avant : massage, pose des électrodes." },
      { x: 57, y: 74, title: "Guidage vocal", text: "L'appareil donne chaque instruction à voix haute, jusqu'à 3 langues disponibles." },
      { x: 72, y: 75, title: "Bouton de choc", text: "Présent sur la version semi-automatique. La version entièrement automatique délivre le choc seule." },
      { x: 15, y: 58, title: "Électrodes préconnectées", text: "Adulte / enfant, déjà reliées à l'appareil : aucune seconde perdue à brancher." },
    ],
    idealFor: ["Bureaux et commerces", "Associations", "Collectivités", "Établissements scolaires"],
  },
  {
    slug: "beneheart-c2",
    model: "BeneHeart C2",
    short: "Le guidage voit plus grand.",
    pitch:
      "Toutes les qualités de la gamme C, avec un écran couleur 7 pouces qui montre chaque geste en animation. Rassurant pour les témoins, même sans formation.",
    priceHT: null,
    image: "/img/c2-open.webp",
    imageAlt: "Défibrillateur Mindray BeneHeart C2 ouvert : capot gris fumé, écran couleur et électrodes préconnectées",
    altImage: "/img/c2-closed.webp",
    thumb: "/img/c2-closed.webp",
    imageRatio: "791/837",
    highlights: [
      "Écran couleur TFT 7\" à luminosité automatique",
      "Guidage vocal et visuel animé",
      "Mode adulte / enfant",
      "Version semi-automatique ou entièrement automatique",
    ],
    keyFigures: [
      { value: "7", unit: "\"", label: "écran couleur à luminosité automatique" },
      { value: "< 8", unit: "s", label: "pour le premier choc (QShock)" },
      { value: "2,3", unit: "kg", label: "batterie comprise" },
    ],
    specs: [
      { label: "Type", value: "DAE semi-automatique ou entièrement automatique" },
      { label: "Écran", value: "Couleur TFT 7\", luminosité automatique" },
      { label: "Onde", value: "Biphasique, compensée en impédance, jusqu'à 360 J" },
      { label: "Énergie adulte", value: "200 – 300 – 360 J" },
      { label: "Énergie enfant", value: "50 – 70 – 100 J" },
      { label: "Premier choc", value: "< 8 s (hors pose des électrodes)" },
      { label: "Poids", value: "2,3 kg, batterie comprise" },
      { label: "Protection", value: "IP55 — chute testée à 1,5 m sur 6 faces" },
      { label: "Batterie et électrodes", value: "Durée de vie jusqu'à 5 ans" },
      { label: "Électrodes", value: "Adulte/enfant, préconnectées" },
      { label: "Mise en marche", value: "À l'ouverture du capot" },
      { label: "Langues", value: "Jusqu'à 3 langues" },
      { label: "Données", value: "Enregistrées par l'appareil, récupération via USB" },
    ],
    hotspots: [
      { x: 70, y: 17, title: "Ouvrir pour démarrer", text: "L'appareil se met sous tension dès l'ouverture du capot." },
      { x: 72, y: 60, title: "Écran couleur 7\"", text: "Chaque geste est montré en animation, avec un réglage automatique de la luminosité." },
      { x: 57, y: 74, title: "Guidage vocal", text: "Les instructions sont données à voix haute, jusqu'à 3 langues disponibles." },
      { x: 72, y: 75, title: "Bouton de choc", text: "Présent sur la version semi-automatique. La version entièrement automatique délivre le choc seule." },
      { x: 15, y: 58, title: "Électrodes préconnectées", text: "Adulte / enfant, déjà reliées à l'appareil : aucune seconde perdue à brancher." },
    ],
    idealFor: ["Salles de sport", "EHPAD et ESAT", "Grands sites accueillant du public", "Lieux à fort passage"],
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const formatPrice = (p: number | null) =>
  p == null
    ? "Tarif sur devis"
    : new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(p) + " HT";

export const productSources = [
  { label: "Mindray — Brochure BeneHeart C2 (FR)", url: "https://www.mindray.com/content/dam/xpace/de/resources/aed/brochure/BeneHeart%20C2%20Brochure%20-%20FR.pdf" },
  { label: "Fiche technique BeneHeart C1A (FR)", url: "https://dplus-services.fr/wp-content/uploads/2024/11/FT_MINDRAY_C1.pdf" },
  { label: "Mindray — BeneHeart C Series", url: "https://www.mindray.com/uk/products/aed/beneheart-c-series" },
];
