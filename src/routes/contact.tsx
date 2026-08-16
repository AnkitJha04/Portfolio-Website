import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  FiDownload,
  FiMapPin,
  FiPhone,
  FiSend,
} from "react-icons/fi";
import { toast } from "sonner";
import { ClientOnly } from "@/components/ClientOnly";
import { PageShell } from "@/components/PageShell";
import { socialLinks } from "@/components/SocialLinks";
import { coverLetter, profile } from "@/data/portfolio";
import { contactMessageSchema, type ContactMessage } from "@/lib/contact-schema";
import { gmailComposeUrl, deliverContactHttp } from "@/lib/mail";
import { sendContactMessage } from "@/server/send-contact-message";
import portrait from "@/assets/Ankit.jpg";

const GlobeScene = lazy(() => import("@/components/three/GlobeScene"));

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & CV — Ankit Jha, Robotics Engineer" },
      {
        name: "description",
        content:
          "Contact Ankit Jha in Navi Mumbai for robotics, embedded AI and computer vision work. Read the cover letter and download the CV.",
      },
      { property: "og:title", content: "Contact & CV — Ankit Jha" },
      {
        property: "og:description",
        content: "Cover letter, downloadable CV and a direct message channel.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

const schema = contactMessageSchema;
type FormValues = ContactMessage;

const fieldClass =
  "glass-soft w-full rounded-md px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring";

function Contact() {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: FormValues) => {
    try {
      const result = await sendContactMessage({ data: values });
      if (result.ok) {
        setSent(true);
        toast.success("Message sent — I'll reply to your email soon.");
        reset();
        return;
      }
    } catch (error) {
      console.error("[contact] server function failed:", error);
    }

    try {
      await deliverContactHttp(values);
      setSent(true);
      toast.success("Message sent — I'll reply to your email soon.");
      reset();
    } catch {
      toast.error("Message could not be sent. Please email me directly.");
    }
  };

  const channels = [
    {
      icon: FiPhone,
      label: "Phone",
      value: profile.contact.phone,
      href: `tel:${profile.contact.phone.replace(/\s/g, "")}`,
    },
    ...socialLinks.map((s) => ({
      icon: s.Icon,
      label: s.label,
      value: s.handle,
      href: s.href,
    })),
  ];

  return (
    <PageShell
      eyebrow="Uplink / 07"
      title="Contact & Resume"
      intro="Open to robotics, embedded AI and computer vision roles and collaborations — worldwide, from Navi Mumbai."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="glass relative overflow-hidden rounded-2xl">
          <div className="h-[320px] sm:h-[420px]">
            <ClientOnly>
              <Suspense fallback={null}>
                <GlobeScene />
              </Suspense>
            </ClientOnly>
          </div>
          <div className="border-t border-border p-7">
            <div className="flex items-center gap-4">
              <img
                src={portrait}
                alt="Portrait of Ankit Jha"
                width={900}
                height={1200}
                loading="lazy"
                className="h-16 w-16 shrink-0 rounded-full border border-border object-cover object-top"
              />
              <div className="min-w-0">
                <p className="font-display text-lg font-semibold">{profile.name}</p>
                <p className="mt-1 flex min-w-0 items-center gap-2 font-mono text-[10px] tracking-[0.12em] text-primary uppercase sm:tracking-[0.25em]">
                  <FiMapPin className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{profile.contact.location}</span>
                </p>
              </div>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {channels.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="glass-soft magnetic group flex items-center gap-3 rounded-md px-4 py-3"
                >
                  <c.icon className="h-4 w-4 text-primary" />
                  <span className="min-w-0">
                    <span className="block font-mono text-[9px] tracking-[0.3em] text-muted-foreground uppercase">
                      {c.label}
                    </span>
                    <span className="block truncate text-sm">{c.value}</span>
                  </span>
                </a>
              ))}
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="magnetic mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md px-5 py-3.5 font-display text-xs font-semibold tracking-[0.2em] text-primary-foreground uppercase"
              style={{ background: "var(--gradient-neon)" }}
            >
              <FiDownload className="h-4 w-4" /> Download CV / Resume (PDF)
            </button>
          </div>
        </section>

        <section className="glass rounded-2xl p-7 sm:p-9">
          <h2 className="text-2xl font-semibold">Send a message</h2>
          <div className="neon-rule mt-4" />
          <form onSubmit={handleSubmit(onSubmit)} className="mt-7 space-y-5" noValidate>
            <div>
              <label
                htmlFor="name"
                className="font-mono text-[10px] tracking-[0.3em] text-muted-foreground uppercase"
              >
                Name
              </label>
              <input
                id="name"
                className={`${fieldClass} mt-2`}
                placeholder="Your name"
                {...register("name")}
              />
              {errors.name && (
                <p className="mt-1.5 text-xs text-destructive">{errors.name.message}</p>
              )}
            </div>
            <div>
              <label
                htmlFor="email"
                className="font-mono text-[10px] tracking-[0.3em] text-muted-foreground uppercase"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                className={`${fieldClass} mt-2`}
                placeholder="you@company.com"
                {...register("email")}
              />
              {errors.email && (
                <p className="mt-1.5 text-xs text-destructive">{errors.email.message}</p>
              )}
            </div>
            <div>
              <label
                htmlFor="subject"
                className="font-mono text-[10px] tracking-[0.3em] text-muted-foreground uppercase"
              >
                Subject
              </label>
              <input
                id="subject"
                className={`${fieldClass} mt-2`}
                placeholder="Role / collaboration"
                {...register("subject")}
              />
              {errors.subject && (
                <p className="mt-1.5 text-xs text-destructive">{errors.subject.message}</p>
              )}
            </div>
            <div>
              <label
                htmlFor="message"
                className="font-mono text-[10px] tracking-[0.3em] text-muted-foreground uppercase"
              >
                Message
              </label>
              <textarea
                id="message"
                rows={5}
                className={`${fieldClass} mt-2 resize-none`}
                placeholder="Tell me about the system you want built."
                {...register("message")}
              />
              {errors.message && (
                <p className="mt-1.5 text-xs text-destructive">{errors.message.message}</p>
              )}
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="magnetic inline-flex w-full items-center justify-center gap-2 rounded-md px-6 py-3.5 font-display text-xs font-semibold tracking-[0.2em] text-primary-foreground uppercase disabled:opacity-60"
              style={{ background: "var(--gradient-neon)" }}
            >
              <FiSend className="h-4 w-4" />{" "}
              {isSubmitting ? "Sending…" : sent ? "Send another" : "Send message"}
            </button>
            <p className="font-mono text-[10px] leading-relaxed tracking-[0.15em] text-muted-foreground uppercase">
              You can also write directly to{" "}
              <a
                className="text-primary"
                href={gmailComposeUrl()}
                target="_blank"
                rel="noopener noreferrer"
              >
                {profile.contact.email}
              </a>
              .
            </p>
          </form>
        </section>
      </div>

      <section className="glass mt-6 rounded-2xl p-7 sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-display text-2xl font-semibold">Cover Letter</h2>
          <span className="font-mono text-[10px] tracking-[0.3em] text-primary uppercase">
            {profile.contact.location}
          </span>
        </div>
        <div className="neon-rule mt-5" />
        <div className="mt-7 space-y-5">
          {coverLetter.split("\n\n").map((para) => (
            <p key={para.slice(0, 24)} className="text-sm leading-relaxed text-foreground/85">
              {para}
            </p>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
