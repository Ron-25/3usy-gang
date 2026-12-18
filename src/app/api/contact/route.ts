import { NextResponse } from "next/server";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Contact form endpoint (demo).
 * Integration point: send via Resend / Postmark, or push to a helpdesk (Gorgias, Zendesk).
 */
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const name = String(body?.name ?? "").trim();
  const email = String(body?.email ?? "").trim();
  const message = String(body?.message ?? "").trim();
  if (!name || !EMAIL.test(email) || message.length < 10) {
    return NextResponse.json({ error: "Please complete every field." }, { status: 400 });
  }
  return NextResponse.json({ ok: true, ticket: `3G-${Math.floor(100000 + Math.random() * 900000)}` });
}
