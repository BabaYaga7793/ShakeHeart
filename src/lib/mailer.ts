/** Envoi d'e-mails via Resend (https://resend.com). Configuration : RESEND_API_KEY, QUOTE_FROM, QUOTE_TO. */
export const esc = (s: unknown) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export const mailConfigured = () => Boolean(process.env.RESEND_API_KEY);
export const inbox = () => process.env.QUOTE_TO ?? "societeshakeheart@gmail.com";

export async function sendMail(p: { to: string[]; subject: string; rows: [string, string][]; intro?: string; replyTo?: string }) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return false;
  const rows = p.rows.map(([k, v]) => `<tr><td style="padding:6px 12px;color:#557;font-weight:600">${esc(k)}</td><td style="padding:6px 12px">${esc(v)}</td></tr>`).join("");
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.QUOTE_FROM ?? "SHAKE Heart <onboarding@resend.dev>",
      to: p.to,
      reply_to: p.replyTo,
      subject: p.subject,
      html: `${p.intro ? `<p style="font-family:sans-serif">${esc(p.intro)}</p>` : ""}<table style="font-family:sans-serif;font-size:14px;border-collapse:collapse">${rows}</table>`,
      text: `${p.intro ? p.intro + "\n\n" : ""}${p.rows.map(([k, v]) => `${k} : ${v}`).join("\n")}`,
    }),
  });
  return r.ok;
}
