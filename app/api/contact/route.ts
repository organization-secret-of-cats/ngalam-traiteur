import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

import { business } from "@/src/config/site";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Escape user input before putting it into email HTML.
function esc(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function clip(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const data = {
    name: clip(body.name, 100),
    email: clip(body.email, 200),
    phone: clip(body.phone, 30),
    eventType: clip(body.eventType, 40),
    eventDate: clip(body.eventDate, 20),
    guests: clip(body.guests, 6),
    message: clip(body.message, 1000),
    lang: body.lang === "en" ? "en" : "fr",
  } as const;

  if (data.name.length < 2 || !EMAIL_RE.test(data.email) || data.message.length < 10) {
    return NextResponse.json({ error: "Invalid fields" }, { status: 400 });
  }

  try {
    await sendEmails(data);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

type ContactData = {
  name: string;
  email: string;
  phone: string;
  eventType: string;
  eventDate: string;
  guests: string;
  message: string;
  lang: "fr" | "en";
};

const confirmText = {
  fr: {
    subject: "Demande reçue – Ngalam Traiteur",
    tagline: "Traiteur & Événements",
    thanks: "Merci",
    intro: "Nous avons bien reçu votre demande. Notre équipe l'examine et vous répondra dans les plus brefs délais.",
    summary: "Résumé de votre demande",
    type: "Type d'événement",
    date: "Date de l'événement",
    guests: "Nombre de convives",
    urgent: "Pour toute demande urgente, n'hésitez pas à nous contacter directement :",
    reply: "Répondre à cet email",
    why: "Vous recevez cet email car vous avez soumis une demande via notre site.",
  },
  en: {
    subject: "Request received – Ngalam Traiteur",
    tagline: "Catering & Events",
    thanks: "Thank you",
    intro: "We have received your request. Our team is reviewing it and will get back to you as soon as possible.",
    summary: "Your request",
    type: "Type of event",
    date: "Event date",
    guests: "Number of guests",
    urgent: "For anything urgent, feel free to contact us directly:",
    reply: "Reply to this email",
    why: "You are receiving this email because you submitted a request on our website.",
  },
};

async function sendEmails(d: ContactData) {
  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
  });

  // Notification to the business
  await transporter.sendMail({
    from: `"Site Web" <${process.env.EMAIL_USER}>`,
    to: process.env.EMAIL_TO,
    replyTo: d.email,
    subject: `Nouvelle demande - ${d.name.replace(/[\r\n]/g, " ")}`,
    html: `
      <h2>Nouvelle demande depuis le site (${d.lang.toUpperCase()})</h2>
      <p><strong>Nom:</strong> ${esc(d.name)}</p>
      <p><strong>Email:</strong> ${esc(d.email)}</p>
      <p><strong>Téléphone:</strong> ${esc(d.phone) || "-"}</p>
      <p><strong>Type d'événement:</strong> ${esc(d.eventType) || "-"}</p>
      <p><strong>Date événement:</strong> ${esc(d.eventDate) || "-"}</p>
      <p><strong>Nombre invités:</strong> ${esc(d.guests) || "-"}</p>
      <h3>Message:</h3>
      <p style="white-space:pre-line">${esc(d.message)}</p>
    `,
  });

  // Confirmation to the customer, in the language they used on the site
  const t = confirmText[d.lang];
  const phonesHtml = business.phones
    .map(
      (p) =>
        `<p style="margin:0 0 6px;font-size:14px;color:#1c1917;font-family:Arial,sans-serif;">📞&nbsp; <a href="${p.href}" style="color:#d97706;text-decoration:none;font-weight:bold;">${p.display}</a></p>`,
    )
    .join("");

  await transporter.sendMail({
    from: `"${business.name}" <${process.env.EMAIL_USER}>`,
    to: d.email,
    replyTo: business.email,
    subject: t.subject,
    html: `<!DOCTYPE html>
<html lang="${d.lang}">
<head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0"/><title>${t.subject}</title></head>
<body style="margin:0;padding:0;background-color:#fdf8f0;font-family:'Georgia',serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#fdf8f0;padding:40px 16px;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">
        <tr><td style="background:linear-gradient(135deg,#92400e 0%,#d97706 60%,#f59e0b 100%);background-color:#d97706;border-radius:16px 16px 0 0;padding:40px 40px 32px;text-align:center;">
          <p style="margin:0 0 8px;font-size:11px;letter-spacing:0.25em;text-transform:uppercase;color:#fde68a;font-family:Arial,sans-serif;">${t.tagline}</p>
          <h1 style="margin:0;font-size:32px;font-weight:normal;color:#ffffff;letter-spacing:0.04em;">${business.name}</h1>
        </td></tr>
        <tr><td style="background:#ffffff;padding:40px 40px 32px;">
          <h2 style="margin:0 0 8px;font-size:24px;font-weight:normal;color:#92400e;">${t.thanks}, ${esc(d.name)}&nbsp;!</h2>
          <p style="margin:0 0 24px;font-size:15px;line-height:1.7;color:#57534e;font-family:Arial,sans-serif;">${t.intro}</p>
          <table width="100%" cellpadding="0" cellspacing="0" style="background:#fffbeb;border:1px solid #fde68a;border-radius:12px;margin-bottom:28px;">
            <tr><td style="padding:20px 24px;">
              <p style="margin:0 0 14px;font-size:11px;letter-spacing:0.2em;text-transform:uppercase;color:#b45309;font-family:Arial,sans-serif;">${t.summary}</p>
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="padding:6px 0;border-bottom:1px solid #fde68a;font-size:13px;color:#78716c;font-family:Arial,sans-serif;">🎉&nbsp; ${t.type}</td>
                  <td align="right" style="padding:6px 0;border-bottom:1px solid #fde68a;font-size:13px;color:#1c1917;font-family:Arial,sans-serif;"><strong>${esc(d.eventType) || "—"}</strong></td>
                </tr>
                <tr>
                  <td style="padding:6px 0;border-bottom:1px solid #fde68a;font-size:13px;color:#78716c;font-family:Arial,sans-serif;">📅&nbsp; ${t.date}</td>
                  <td align="right" style="padding:6px 0;border-bottom:1px solid #fde68a;font-size:13px;color:#1c1917;font-family:Arial,sans-serif;"><strong>${esc(d.eventDate) || "—"}</strong></td>
                </tr>
                <tr>
                  <td style="padding:6px 0;font-size:13px;color:#78716c;font-family:Arial,sans-serif;">👥&nbsp; ${t.guests}</td>
                  <td align="right" style="padding:6px 0;font-size:13px;color:#1c1917;font-family:Arial,sans-serif;"><strong>${esc(d.guests) || "—"}</strong></td>
                </tr>
              </table>
            </td></tr>
          </table>
          <p style="margin:0 0 14px;font-size:14px;color:#57534e;font-family:Arial,sans-serif;">${t.urgent}</p>
          <table width="100%" cellpadding="0" cellspacing="0" style="background:#fff7ed;border-radius:10px;margin-bottom:32px;">
            <tr><td style="padding:16px 24px;">
              ${phonesHtml}
              <p style="margin:0;font-size:14px;color:#1c1917;font-family:Arial,sans-serif;">✉️&nbsp; <a href="mailto:${business.email}" style="color:#d97706;text-decoration:none;font-weight:bold;">${business.email}</a></p>
            </td></tr>
          </table>
          <table width="100%" cellpadding="0" cellspacing="0"><tr><td align="center">
            <a href="mailto:${business.email}" style="display:inline-block;background:#d97706;color:#ffffff;text-decoration:none;font-family:Arial,sans-serif;font-size:14px;font-weight:bold;letter-spacing:0.05em;padding:14px 36px;border-radius:50px;">${t.reply}</a>
          </td></tr></table>
        </td></tr>
        <tr><td style="background:#1c1917;border-radius:0 0 16px 16px;padding:24px 40px;text-align:center;">
          <p style="margin:0 0 4px;font-size:13px;color:#d6d3d1;font-family:Arial,sans-serif;">${business.name}</p>
          <p style="margin:0;font-size:12px;color:#78716c;font-family:Arial,sans-serif;">${business.address.street} · ${business.address.postalCode} ${business.address.city}, France</p>
          <p style="margin:12px 0 0;font-size:11px;color:#57534e;font-family:Arial,sans-serif;">${t.why}</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`,
  });
}
