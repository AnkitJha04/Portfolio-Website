import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { education } from "@/data/portfolio";

export const Route = createFileRoute("/education")({
  head: () => ({
    meta: [
      { title: "Education Timeline — Ankit Jha" },
      {
        name: "description",
        content:
          "Academic record of Ankit Jha: B.E. Automation & Robotics at VESIT with a minor in AIML (9.32 CGPA).",
      },
      { property: "og:title", content: "Education — Ankit Jha" },
      {
        property: "og:description",
        content: "VESIT B.E. Automation & Robotics with a minor in AIML.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Education,
});

function Education() {
  const max = 10;
  return (
    <PageShell
      eyebrow="Academics / 02"
      title="Education"
      intro="Major in Automation & Robotics with a minor in AIML — semester record and schooling as a single timeline."
    >
      <section className="glass rounded-2xl p-5 sm:p-9">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-semibold sm:text-3xl">
              {education.degree}
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">{education.institution}</p>
          </div>
          <p className="neon-text font-display text-3xl font-bold sm:text-4xl">{education.cgpa}</p>
        </div>
        <div className="neon-rule mt-6" />
        <p className="mt-5 font-mono text-[11px] tracking-[0.25em] text-primary uppercase">
          {education.period}
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <article className="glass-soft rounded-xl p-5">
            <p className="font-mono text-[10px] tracking-[0.3em] text-primary uppercase">Major</p>
            <h3 className="mt-3 font-display text-lg font-semibold sm:text-xl">
              {education.major}
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">{education.degree}</p>
          </article>
          <article className="glass-soft rounded-xl p-5">
            <p className="font-mono text-[10px] tracking-[0.3em] text-primary uppercase">Minor</p>
            <h3 className="mt-3 font-display text-lg font-semibold sm:text-xl">
              {education.minor}
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Pursued alongside the Automation & Robotics major at VESIT.
            </p>
          </article>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {education.semesters.map((s) => (
            <div key={s.term} className="glass-soft rounded-xl p-5">
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-[11px] tracking-[0.25em] text-muted-foreground uppercase">
                  {s.term}
                </span>
                <span className="font-display text-xl font-bold">{s.sgpi.toFixed(2)}</span>
              </div>
              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${(s.sgpi / max) * 100}%`,
                    background: "var(--gradient-neon)",
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="font-mono text-[11px] tracking-[0.35em] text-muted-foreground uppercase">
          Timeline
        </h2>
        <ol className="mt-8 relative border-l border-border pl-6 sm:pl-10">
          {education.timeline.map((t) => (
            <li key={t.title} className="relative pb-10 last:pb-0">
              <span
                className="absolute -left-[31px] mt-2 h-3 w-3 rotate-45 sm:-left-[47px]"
                style={{ background: "var(--gradient-neon)" }}
              />
              <article className="glass tilt-card rounded-xl p-6">
                <p className="font-mono text-[10px] tracking-[0.3em] text-primary uppercase">
                  {t.period}
                </p>
                <h3 className="mt-3 text-xl font-semibold">{t.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{t.place}</p>
                <p className="mt-4 text-sm text-foreground/85">{t.detail}</p>
              </article>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-14">
        <h2 className="font-mono text-[11px] tracking-[0.35em] text-muted-foreground uppercase">
          Leadership
        </h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-3">
          {education.leadership.map((role) => (
            <li key={role} className="glass-soft rounded-xl p-5 text-sm">
              {role}
            </li>
          ))}
        </ul>
      </section>
    </PageShell>
  );
}
