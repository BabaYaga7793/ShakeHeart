import { NextResponse } from "next/server";
import { inbox, mailConfigured, sendMail } from "@/lib/mailer";

/** Demande de rappel par le conseiller. */
export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  if (!b) return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  if (b.website) return NextResponse.json({ ok: true });
  const name = String(b.name ?? "").trim();
  const phone = String(b.phone ?? "").trim();
  if (name.length < 2 || phone.replace(/\D/g, "").length < 9) return NextResponse.json({ error: "invalid_fields" }, { status: 422 });
  if (!mailConfigured()) return NextResponse.json({ error: "not_configured" }, { status: 503 });
  const to = process.env.ADVISOR_EMAIL ? [process.env.ADVISOR_EMAIL, inbox()] : [inbox()];
  const ok = await sendMail({
    to,
    subject: `À rappeler : ${name} — ${String(b.slot ?? "")}`,
    rows: [["Nom", name], ["Téléphone", phone], ["Établissement", String(b.org ?? "")], ["Créneau", String(b.slot ?? "")], ["Contexte", String(b.context ?? "—")]],
  });
  return ok ? NextResponse.json({ ok: true }) : NextResponse.json({ error: "send_failed" }, { status: 502 });
}
