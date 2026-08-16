import { profile } from "@/data/portfolio";
import type { ContactMessage } from "@/lib/contact-schema";

/** Opens Gmail compose with only the personal inbox as the recipient. */
export function gmailComposeUrl(subject = "", body = "") {
  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: profile.contact.email,
    su: subject,
    body,
  });
  return `https://mail.google.com/mail/?${params.toString()}`;
}

/**
 * HTTPS delivery that works on Vercel (Gmail SMTP is often blocked from serverless IPs).
 * First live submit may send a one-time activation email from FormSubmit — click it once.
 */
export async function deliverContactHttp(data: ContactMessage, to = profile.contact.email) {
  const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(to)}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      name: data.name,
      email: data.email,
      _replyto: data.email,
      _subject: `Portfolio: ${data.subject}`,
      message: data.message,
      _template: "box",
      _captcha: "false",
    }),
  });

  const payload = (await response.json().catch(() => null)) as
    | { success?: string | boolean; message?: string }
    | null;

  const succeeded =
    response.ok && (payload?.success === true || payload?.success === "true");

  if (!succeeded) {
    throw new Error(payload?.message ?? `FormSubmit failed (${response.status})`);
  }
}
