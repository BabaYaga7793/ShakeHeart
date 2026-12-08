// Liste ce qu'il reste à remplir avant la mise en ligne : `npm run verifier`
import { readFileSync, existsSync } from "node:fs";

const site = readFileSync("src/lib/site.ts", "utf8");
const rental = readFileSync("src/lib/rental.ts", "utf8");
const todo = [];

const labels = {
  phone: "Téléphone (format +33...)", phoneDisplay: "Téléphone affiché (01 23 45 67 89)", address: "Adresse du siège", area: "Zone d'intervention",
  company: "Raison sociale", form: "Forme juridique (SAS, SARL...)", capital: "Capital social", siret: "SIRET", rcsCity: "Ville du greffe (RCS)",
  vat: "N° de TVA intracommunautaire", director: "Directeur de la publication", court: "Ville du tribunal de commerce", hours: "Horaires du conseiller",
};
for (const block of [["site", site.split("export const advisor")[0]], ["advisor", (site.split("export const advisor")[1] || "").split("export const terms")[0]]]) {
  for (const m of block[1].matchAll(/(\w+):\s*""/g)) {
    if (m[1] === "photo") continue;
    todo.push(`${block[0] === "advisor" ? "Conseiller — " : ""}${labels[m[1]] ?? m[1]}  →  src/lib/site.ts`);
  }
}
if (/terms\s*=\s*\{[^}]*validated:\s*false/.test(site)) todo.push("CGL à faire relire, puis terms.validated: true  →  src/lib/site.ts");
if (/validated:\s*false/.test(rental)) todo.push("Tarifs et durée d'engagement à confirmer, puis validated: true  →  src/lib/rental.ts");

let env = {};
if (existsSync(".env.local")) for (const l of readFileSync(".env.local", "utf8").split("\n")) { const [k, ...v] = l.split("="); if (k) env[k.trim()] = v.join("=").trim(); }
const get = (k) => process.env[k] || env[k];
const envs = [["RESEND_API_KEY", "envoi des formulaires par e-mail", true], ["QUOTE_FROM", "adresse expéditrice vérifiée chez Resend", true], ["SITE_URL", "adresse finale du site", false], ["STRIPE_SECRET_KEY", "paiement en ligne (facultatif)", false]];
const missingEnv = envs.filter(([k]) => !get(k));

console.log("\n  SHAKE Heart — vérification avant mise en ligne\n");
if (!todo.length) console.log("  ✓ Toutes les informations sont renseignées.");
else { console.log(`  ${todo.length} information(s) à compléter :`); todo.forEach((t) => console.log("   •", t)); }
if (missingEnv.length) {
  console.log("\n  Variables à définir dans Netlify (Site configuration → Environment variables) :");
  missingEnv.forEach(([k, d, req]) => console.log(`   • ${k} — ${d}${req ? "" : ""}`));
}
console.log("");
process.exit(todo.length ? 1 : 0);
