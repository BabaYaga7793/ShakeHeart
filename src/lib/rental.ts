/**
 * Offre de location en ligne, réservée aux professionnels.
 * Deux formules, maintenance incluse dans les deux : « Essentiel » (consommables et installation payants) et « Tout compris ».
 * ⚠️ La durée d'engagement, le prix des options et le détail
 * de chaque formule sont INDICATIFS : à confirmer, puis passer `validated` à true.
 */
export const rental = {
  validated: false,
  vat: 0.2,
  /** Durée d'engagement affichée — à valider. */
  engagementMonths: 12,
  formulas: [
    {
      key: "essentiel" as const,
      name: "Essentiel",
      tagline: "Location et maintenance",
      /** Loyer mensuel HT par modèle */
      prices: { "beneheart-c1a": 35, "beneheart-c2": 39 },
      includes: ["Le défibrillateur Mindray", "Électrodes adulte/enfant et batterie d'origine fournies", "Livraison", "Maintenance incluse", "Un conseiller joignable"],
      excludes: ["Installation sur place : payante", "Remplacement des électrodes et de la batterie : payant", "Aide à la déclaration Géo'DAE", "Appareil de remplacement en cas de panne"],
    },
    {
      key: "tout-compris" as const,
      name: "Tout compris",
      tagline: "Rien à gérer",
      prices: { "beneheart-c1a": 45, "beneheart-c2": 49 },
      includes: [
        "Le défibrillateur Mindray",
        "Livraison et installation sur place",
        "Maintenance incluse",
        "Électrodes et batterie remplacées sans frais",
        "Aide à la déclaration Géo'DAE",
        "Appareil de remplacement en cas de panne",
      ],
      excludes: [] as string[],
    },
  ],
  options: [
    /** Tarif non fixé : monthlyHT null = « sur devis », non compté dans le total. */
    { key: "formation", label: "Formation des équipes", hint: "Alerter, masser, défibriller : tarif communiqué par un conseiller", monthlyHT: null },
  ] as { key: string; label: string; hint: string; monthlyHT: number | null; only?: "essentiel" | "tout-compris" }[],
};

export type ModelKey = "beneheart-c1a" | "beneheart-c2";
export type FormulaKey = (typeof rental.formulas)[number]["key"];

export const eur = (n: number, digits = 2) =>
  new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", minimumFractionDigits: Number.isInteger(n) ? 0 : digits, maximumFractionDigits: digits }).format(n);

export const formula = (k: FormulaKey) => rental.formulas.find((f) => f.key === k)!;
export const fromPrice = (m?: ModelKey) => Math.min(...rental.formulas.map((f) => (m ? f.prices[m] : Math.min(...Object.values(f.prices)))));
export const optionsFor = (k: FormulaKey) => rental.options.filter((o) => !o.only || o.only === k);

export function quote(model: ModelKey, f: FormulaKey, qty: number, options: string[]) {
  const unit = formula(f).prices[model];
  const chosen = optionsFor(f).filter((o) => options.includes(o.key));
  const opt = chosen.reduce((s, o) => s + (o.monthlyHT ?? 0), 0);
  const onQuote = chosen.filter((o) => o.monthlyHT == null);
  const monthlyHT = (unit + opt) * qty;
  return { unit, opt, chosen, onQuote, monthlyHT, monthlyTTC: monthlyHT * (1 + rental.vat) };
}

/** Pré-sélection transmise d'une page à l'autre (navigation côté client). */
let preset: { model?: ModelKey } = {};
export const setRentalPreset = (p: { model?: ModelKey }) => { preset = p; };
export const takeRentalPreset = () => { const p = preset; preset = {}; return p; };
