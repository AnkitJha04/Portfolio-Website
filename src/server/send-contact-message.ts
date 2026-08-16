import { createServerFn } from "@tanstack/react-start";
import nodemailer from "nodemailer";
import { profile } from "@/data/portfolio";
import { contactMessageSchema } from "@/lib/contact-schema";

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

export const sendContactMessage = createServerFn({ method: "POST" })
  .validator(contactMessageSchema)
  .handler(async ({ data }) => {
    const user = env("SMTP_USER");
    const pass = env("SMTP_PASS");

    if (!user || !pass) {
      console.error("[contact] SMTP_USER / SMTP_PASS missing at runtime.");
      return { ok: false as const, reason: "not_configured" };
    }

    const from = env("MAIL_FROM") ?? profile.contact.email;
    const to = env("MAIL_TO") ?? profile.contact.email;
    const host = env("SMTP_HOST") ?? "smtp.gmail.com";
    const port = Number(env("SMTP_PORT") ?? (process.env["VERCEL"] ? "465" : "587"));

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
      connectionTimeout: 15_000,
      greetingTimeout: 15_000,
      socketTimeout: 15_000,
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

    try {
      await transporter.sendMail({
        from: `"Portfolio" <${from}>`,
        to,
        replyTo: `"${data.name}" <${data.email}>`,
        subject: `Portfolio: ${data.subject}`,
        text,
        html,
      });
      return { ok: true as const };
    } catch (error) {
      console.error("[contact] SMTP send failed:", error);
      return { ok: false as const, reason: "send_failed" };
    }
  });
