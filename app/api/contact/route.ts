import { NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/validations";

export const runtime = "nodejs";

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Neispravan zahtev." }, { status: 400 });
  }

  // Honeypot – botovi popunjavaju skriveno polje; tiho "uspeh" bez slanja
  if (body && typeof body === "object" && (body as { website?: string }).website) {
    return NextResponse.json({ ok: true });
  }

  const parsed = contactFormSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Proverite unete podatke.", fields: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const { MAILJET_API_KEY, MAILJET_SECRET_KEY, SITE_MAIL_SENDER, SITE_MAIL_RECEIVER } = process.env;
  if (!MAILJET_API_KEY || !MAILJET_SECRET_KEY || !SITE_MAIL_SENDER || !SITE_MAIL_RECEIVER) {
    console.error("Mailjet env varijable nisu podešene.");
    return NextResponse.json({ error: "Slanje trenutno nije dostupno." }, { status: 500 });
  }

  const { name, email, phone, message } = parsed.data;
  const siteName = process.env.NEXT_PUBLIC_SITE_NAME ?? "Sajt";

  const html = `
    <h2>Nova poruka sa sajta</h2>
    <p><strong>Ime:</strong> ${escapeHtml(name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    <p><strong>Telefon:</strong> ${phone ? escapeHtml(phone) : "—"}</p>
    <p><strong>Poruka:</strong></p>
    <p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>
  `;
  const text = `Ime: ${name}\nEmail: ${email}\nTelefon: ${phone ?? "-"}\n\n${message}`;

  try {
    const res = await fetch("https://api.mailjet.com/v3.1/send", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization:
          "Basic " + Buffer.from(`${MAILJET_API_KEY}:${MAILJET_SECRET_KEY}`).toString("base64"),
      },
      body: JSON.stringify({
        Messages: [
          {
            From: { Email: SITE_MAIL_SENDER.trim(), Name: siteName },
            To: [{ Email: SITE_MAIL_RECEIVER.trim() }],
            ReplyTo: { Email: email, Name: name },
            Subject: `Nova poruka sa sajta – ${name}`,
            TextPart: text,
            HTMLPart: html,
          },
        ],
      }),
    });

    if (!res.ok) {
      console.error("Mailjet greška:", res.status, await res.text());
      return NextResponse.json({ error: "Slanje nije uspelo. Pokušajte ponovo." }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Mailjet izuzetak:", err);
    return NextResponse.json({ error: "Slanje nije uspelo. Pokušajte ponovo." }, { status: 502 });
  }
}
