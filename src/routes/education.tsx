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
          "Academic record of Ankit Jha: B.E. Automation & Robotics at VESIT (9.32 CGPA), semester SGPIs, entrance exams and schooling.",
      },
      { property: "og:title", content: "Education — Ankit Jha" },
      {
        property: "og:description",
        content: "VESIT B.E. Automation & Robotics, semester-wise SGPI and entrance results.",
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
      intro="Semester-wise academic record, entrance results and schooling — laid out as a single technical timeline."
    >
      <section className="glass rounded-2xl p-7 sm:p-9">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-semibold sm:text-3xl">
              {education.degree}
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">{education.institution}</p>
          </div>
          <p className="neon-text font-display text-4xl font-bold">{education.cgpa}</p>
        </div>
        <div className="neon-rule mt-6" />
        <p className="mt-5 font-mono text-[11px] tracking-[0.25em] text-primary uppercase">
          {education.period}
        </p>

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

      <section className="mt-10 grid gap-5 sm:grid-cols-2">
        {education.exams.map((e) => (
          <article key={e.name} className="glass tilt-card rounded-xl p-6">
            <p className="font-mono text-[10px] tracking-[0.3em] text-accent uppercase">
              Entrance Exam
            </p>
            <h3 className="mt-3 text-xl font-semibold">{e.name}</h3>
            <p className="mt-2 font-display text-2xl font-bold text-primary">{e.result}</p>
          </article>
        ))}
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
