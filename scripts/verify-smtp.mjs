import { readFileSync } from "node:fs";
import nodemailer from "nodemailer";

const env = Object.fromEntries(
  readFileSync(".env", "utf8")
    .split(/\r?\n/)
    .filter((line) => line && !line.startsWith("#") && line.includes("="))
    .map((line) => {
      const i = line.indexOf("=");
      return [
        line.slice(0, i).trim(),
        line
          .slice(i + 1)
          .trim()
          .replace(/^["']|["']$/g, ""),
      ];
    }),
);

const transporter = nodemailer.createTransport({
  host: env.SMTP_HOST || "smtp.gmail.com",
  port: Number(env.SMTP_PORT || 587),
  secure: false,
  auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
});

try {
  await transporter.verify();
  console.log("SMTP_OK", env.SMTP_USER);
} catch (error) {
  const err = error instanceof Error ? error : new Error(String(error));
  console.error("SMTP_FAIL", err.message);
  process.exitCode = 1;
}
