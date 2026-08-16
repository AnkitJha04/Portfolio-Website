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

export const sendContactMessage = createServerFn({ method: "POST" })
  .validator(contactMessageSchema)
  .handler(async ({ data }) => {
    const user = process.env["SMTP_USER"];
    const pass = process.env["SMTP_PASS"];

    if (!user || !pass) {
      console.error("[contact] SMTP_USER / SMTP_PASS are missing. Restart npm run dev after editing .env.");
      throw new Error("Email is not configured on the server.");
    }

    const from = profile.contact.email;
    const to = profile.contact.email;
    const host = process.env["SMTP_HOST"] ?? "smtp.gmail.com";
    const port = Number(process.env["SMTP_PORT"] ?? "587");

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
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
    } catch (error) {
      console.error("[contact] SMTP send failed:", error);
      throw error;
    }

    return { ok: true as const };
  });
