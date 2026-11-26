import { NextResponse } from "next/server";

type Inquiry = {
  name?: string;
  email?: string;
  service?: string;
  channel?: string;
  message?: string;
  company?: string; // honeypot
};

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  let body: Inquiry;
  try {
    body = (await req.json()) as Inquiry;
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  // Bots fill the hidden field: pretend success, send nothing.
  if (clean(body.company, 200)) return NextResponse.json({ ok: true });

  const name = clean(body.name, 120);
  const email = clean(body.email, 200);
  const service = clean(body.service, 120);
  const channel = clean(body.channel, 300);
  const message = clean(body.message, 5000);

  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "invalid_fields" }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.INQUIRY_TO_EMAIL;
  if (!apiKey || !to) {
    return NextResponse.json({ error: "not_configured" }, { status: 503 });
  }

  const html = `
    <h2>New commission request</h2>
    <p><b>Name:</b> ${escape(name)}</p>
    <p><b>Email:</b> ${escape(email)}</p>
    <p><b>Service:</b> ${escape(service)}</p>
    <p><b>Channel:</b> ${escape(channel || "-")}</p>
    <p><b>Message:</b><br>${escape(message).replace(/\n/g, "<br>")}</p>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.INQUIRY_FROM_EMAIL || "BANZIA Website <onboarding@resend.dev>",
      to: [to],
      reply_to: email,
      subject: `Commission request: ${service || "General"} — ${name}`,
      html,
    }),
  });

  if (!res.ok) {
    return NextResponse.json({ error: "send_failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
