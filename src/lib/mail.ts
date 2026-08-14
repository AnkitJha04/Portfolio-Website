import { profile } from "@/data/portfolio";

/** Opens Gmail's compose window in a new tab, pre-addressed to Ankit. */
export function gmailComposeUrl(subject = "", body = "") {
  const to = `${profile.contact.email},${profile.contact.academicEmail}`;
  const params = new URLSearchParams({ view: "cm", fs: "1", to, su: subject, body });
  return `https://mail.google.com/mail/?${params.toString()}`;
}