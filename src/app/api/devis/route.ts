import { NextResponse } from "next/server";

/**
 * Transmission des demandes de devis.
 * Service d'envoi : Resend (https://resend.com). À configurer dans les variables d'environnement :
 *   RESEND_API_KEY   clé API Resend
 *   QUOTE_FROM       expéditeur vérifié, ex. "SHAKE Heart <devis@shakeheart.fr>"
 *   QUOTE_TO         destinataire (par défaut societeshakeheart@gmail.com)
 * Tant que la clé n'est pas renseignée, l'API répond 503 et le formulaire propose l'envoi via la messagerie du visiteur.
 */
export const runtime = "nodejs";

const esc = (s: unknown) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  // Pot de miel : un robot remplit ce champ caché
  if (body.website) return NextResponse.json({ ok: true });

  const email = String(body.email ?? "").trim();
  const name = String(body.name ?? "").trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || name.length < 2 || body.consent !== true) {
    return NextResponse.json({ error: "invalid_fields" }, { status: 422 });
  }

  const summary = Array.isArray(body.summary) ? (body.summary as [string, string][]).slice(0, 20) : [];
  const key = process.env.RESEND_API_KEY;
  if (!key) return NextResponse.json({ error: "not_configured" }, { status: 503 });

  const from = process.env.QUOTE_FROM ?? "SHAKE Heart <onboarding@resend.dev>";
  const to = process.env.QUOTE_TO ?? "societeshakeheart@gmail.com";
  const rows = summary.map(([k, v]) => `<tr><td style="padding:6px 12px;color:#557;font-weight:600">${esc(k)}</td><td style="padding:6px 12px">${esc(v)}</td></tr>`).join("");
  const text = summary.map(([k, v]) => `${k} : ${v}`).join("\n");

  const send = (payload: Record<string, unknown>) =>
    fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

  const internal = await send({
    from,
    to: [to],
    reply_to: email,
    subject: `Nouvelle demande de devis — ${name}`,
    html: `<h2 style="font-family:sans-serif;color:#07334F">Nouvelle demande de devis</h2><table style="font-family:sans-serif;font-size:14px;border-collapse:collapse">${rows}</table>`,
    text,
  });
  if (!internal.ok) return NextResponse.json({ error: "send_failed" }, { status: 502 });

  // Copie au demandeur (best effort)
  await send({
    from,
    to: [email],
    subject: "Votre demande de devis SHAKE Heart",
    html: `<p style="font-family:sans-serif">Bonjour ${esc(name)},</p><p style="font-family:sans-serif">Nous avons bien reçu votre demande. Voici votre récapitulatif :</p><table style="font-family:sans-serif;font-size:14px">${rows}</table><p style="font-family:sans-serif">L'équipe SHAKE Heart</p>`,
    text: `Bonjour ${name},\n\nNous avons bien reçu votre demande.\n\n${text}\n\nL'équipe SHAKE Heart`,
  }).catch(() => null);

  return NextResponse.json({ ok: true });
}
