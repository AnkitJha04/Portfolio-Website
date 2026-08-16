import { createServerFn } from "@tanstack/react-start";
import nodemailer from "nodemailer";
import { profile } from "@/data/portfolio";
import { contactMessageSchema } from "@/lib/contact-schema";
import { deliverContactHttp } from "@/lib/mail";

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function env(name: string) {
  return process.env[name]?.trim() || undefined;
}

async function deliverViaSmtp(data: {
  name: string;
  email: string;
  subject: string;
  message: string;
}) {
  const user = env("SMTP_USER");
  const pass = env("SMTP_PASS");
  if (!user || !pass) return false;

  const from = env("MAIL_FROM") ?? profile.contact.email;
  const to = env("MAIL_TO") ?? profile.contact.email;
  const host = env("SMTP_HOST") ?? "smtp.gmail.com";
  const port = Number(env("SMTP_PORT") ?? "587");

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
    connectionTimeout: 12_000,
    greetingTimeout: 12_000,
    socketTimeout: 12_000,
  });

  const text = [
    `New portfolio message from ${data.name}`,
    `Reply-to: ${data.email}`,
    `Subject: ${data.subject}`,
    "",
    data.message,
  ].join("\n");

  const html = `
    <p><strong>From:</strong> ${escapeHtml(data.name)} &lt;${escapeHtml(data.email)}&gt;</p>
    <p><strong>Subject:</strong> ${escapeHtml(data.subject)}</p>
    <p style="white-space:pre-wrap">${escapeHtml(data.message)}</p>
  `;

  await transporter.sendMail({
    from: `"Portfolio" <${from}>`,
    to,
    replyTo: `"${data.name}" <${data.email}>`,
    subject: `Portfolio: ${data.subject}`,
    text,
    html,
  });
  return true;
}

export const sendContactMessage = createServerFn({ method: "POST" })
  .validator(contactMessageSchema)
  .handler(async ({ data }) => {
    try {
      if (await deliverViaSmtp(data)) return { ok: true as const };
    } catch (error) {
      console.error("[contact] SMTP failed, trying HTTPS:", error);
    }

    try {
      await deliverContactHttp(data, env("MAIL_TO") ?? profile.contact.email);
      return { ok: true as const };
    } catch (error) {
      console.error("[contact] HTTPS delivery failed:", error);
      return { ok: false as const, reason: "send_failed" };
    }
  });
