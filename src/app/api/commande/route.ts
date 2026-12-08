import { NextResponse } from "next/server";
import { inbox, mailConfigured, sendMail } from "@/lib/mailer";
import { formula, optionsFor, quote, rental, type FormulaKey, type ModelKey } from "@/lib/rental";
import { products } from "@/lib/products";
import { site } from "@/lib/site";

/**
 * Commande de location en ligne.
 * 1. Le montant est TOUJOURS recalculé ici à partir de src/lib/rental.ts (jamais repris du navigateur).
 * 2. La commande est envoyée par e-mail à SHAKE Heart (Resend) avec copie au client.
 * 3. Si STRIPE_SECRET_KEY est défini, un abonnement Stripe Checkout est créé (prélèvement SEPA ou carte)
 *    et l'URL de paiement est renvoyée au navigateur. Sinon, SHAKE Heart envoie le mandat de prélèvement
 *    et le contrat de location au client après validation.
 */
export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  if (!b) return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  if (b.website) return NextResponse.json({ ok: true });

  const model = b.model as ModelKey;
  const f = b.formula as FormulaKey;
  const qty = Math.max(1, Math.min(20, Number(b.qty) || 1));
  if (!["beneheart-c1a", "beneheart-c2"].includes(model) || !rental.formulas.some((x) => x.key === f)) return NextResponse.json({ error: "invalid_offer" }, { status: 422 });
  const options: string[] = Array.isArray(b.options) ? b.options.filter((o: string) => optionsFor(f).some((x) => x.key === o)) : [];

  const c = b.customer ?? {};
  const email = String(c.email ?? "").trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || String(c.name ?? "").trim().length < 2 || String(c.company ?? "").trim().length < 2 || !String(c.address ?? "").trim() || String(c.siret ?? "").replace(/\s/g, "").length !== 14 || b.accept !== true) {
    return NextResponse.json({ error: "invalid_fields" }, { status: 422 });
  }

  const q = quote(model, f, qty, options);
  const ref = "SH-" + Date.now().toString(36).toUpperCase();
  const productName = products.find((p) => p.slug === model)!.model;
  const rows: [string, string][] = [
    ["Référence", ref],
    ["Modèle", `${productName} (${b.version === "auto" ? "entièrement automatique" : "semi-automatique"})`],
    ["Quantité", String(qty)],
    ["Formule", formula(f).name],
    ["Engagement", `${rental.engagementMonths} mois`],
    ["Options", q.chosen.map((o) => o.label + (o.monthlyHT == null ? " (tarif à communiquer)" : "")).join(", ") || "Aucune"],
    ["Loyer mensuel", `${q.monthlyHT.toFixed(2)} € HT (${q.monthlyTTC.toFixed(2)} € TTC)`],
    ["Paiement", b.billing === "annual" ? "Annuel" : "Mensuel"],
    ["Établissement", String(c.company)],
    ["SIRET", String(c.siret ?? "")],
    ["Contact", String(c.name)],
    ["E-mail", email],
    ["Téléphone", String(c.phone ?? "")],
    ["Adresse d'installation", `${c.address} ${c.zip ?? ""} ${c.city ?? ""}`.trim()],
    ["Date souhaitée", String(c.date ?? "Dès que possible")],
  ];

  let checkoutUrl: string | undefined;
  const stripeKey = process.env.STRIPE_SECRET_KEY;
  if (stripeKey) {
    const form = new URLSearchParams();
    form.set("mode", "subscription");
    form.set("customer_email", email);
    form.set("success_url", `${process.env.SITE_URL ?? site.url}/location?commande=${ref}`);
    form.set("cancel_url", `${process.env.SITE_URL ?? site.url}/location`);
    form.set("payment_method_types[0]", "sepa_debit");
    form.set("payment_method_types[1]", "card");
    form.set("line_items[0][quantity]", "1");
    form.set("line_items[0][price_data][currency]", "eur");
    form.set("line_items[0][price_data][unit_amount]", String(Math.round(q.monthlyHT * 100)));
    form.set("line_items[0][price_data][recurring][interval]", "month");
    form.set("line_items[0][price_data][tax_behavior]", "exclusive");
    form.set("line_items[0][price_data][product_data][name]", `Location ${productName} ×${qty} — ${formula(f).name}`);
    form.set("metadata[ref]", ref);
    form.set("subscription_data[metadata][ref]", ref);
    const r = await fetch("https://api.stripe.com/v1/checkout/sessions", { method: "POST", headers: { Authorization: `Bearer ${stripeKey}` }, body: form });
    if (r.ok) checkoutUrl = (await r.json()).url;
  }

  if (!mailConfigured() && !checkoutUrl) return NextResponse.json({ error: "not_configured" }, { status: 503 });
  await sendMail({ to: [inbox()], replyTo: email, subject: `Nouvelle commande de location ${ref}`, rows });
  await sendMail({ to: [email], subject: `Votre commande de location SHAKE Heart (${ref})`, intro: `Bonjour ${c.name}, merci pour votre commande. Voici votre récapitulatif. Nous revenons vers vous pour fixer la date d'installation.`, rows }).catch(() => false);
  return NextResponse.json({ ok: true, ref, checkoutUrl });
}
