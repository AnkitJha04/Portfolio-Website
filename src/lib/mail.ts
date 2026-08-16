import { profile } from "@/data/portfolio";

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