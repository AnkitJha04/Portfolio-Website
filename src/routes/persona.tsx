import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { awards, persona } from "@/data/portfolio";

export const Route = createFileRoute("/persona")({
  head: () => ({
    meta: [
      { title: "Persona & Achievements — Ankit Jha" },
      {
        name: "description",
        content:
          "A candid profile of Ankit Jha: technical strengths in PCB design and sensor fusion, soft skills, honest weaknesses and hackathon achievements.",
      },
      { property: "og:title", content: "Persona — Ankit Jha" },
      {
        property: "og:description",
        content: "Strengths, weaknesses and competition results, laid out as a dashboard.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Persona,
});

function Persona() {
  return (
    <PageShell
      eyebrow="Persona / 07"
      title="More About Me"
      intro="A candid engineering profile — where I am strong, where I am still working on myself, and what I have won along the way."
    >
      <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <div className="grid gap-6">
          <section className="glass rounded-2xl p-7 sm:p-9">
            <h2 className="font-mono text-[11px] tracking-[0.35em] text-muted-foreground uppercase">
              Technical Core
            </h2>
            <div className="neon-rule mt-4" />
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {persona.technicalCore.map((s) => (
                <li key={s} className="glass-soft flex items-center gap-3 rounded-lg px-4 py-3">
                  <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-primary" />
                  <span className="text-sm font-medium">{s}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="glass rounded-2xl p-7 sm:p-9">
            <h2 className="font-mono text-[11px] tracking-[0.35em] text-muted-foreground uppercase">
              Software & Tools
            </h2>
            <div className="neon-rule mt-4" />
            <ul className="mt-6 flex flex-wrap gap-2">
              {persona.tools.map((t) => (
                <li
                  key={t}
                  className="glass-soft rounded-md px-3 py-2 font-mono text-[11px] text-foreground/85"
                >
                  {t}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="grid gap-6">
          <section className="glass rounded-2xl p-7">
            <h2 className="font-mono text-[11px] tracking-[0.35em] text-muted-foreground uppercase">
              Soft Skills
            </h2>
            <div className="neon-rule mt-4" />
            <ul className="mt-6 flex flex-wrap gap-2">
              {persona.softStrengths.map((s) => (
                <li
                  key={s}
                  className="glass-soft rounded-md px-3 py-2 font-mono text-[11px] text-foreground/85"
                >
                  {s}
                </li>
              ))}
            </ul>
          </section>

          <section className="glass rounded-2xl p-7">
            <h2 className="font-mono text-[11px] tracking-[0.35em] text-muted-foreground uppercase">
              Weaknesses
            </h2>
            <div className="neon-rule mt-4" />
            <ul className="mt-6 space-y-4">
              {persona.weaknesses.map((w) => (
                <li key={w} className="flex items-start gap-3 text-sm text-muted-foreground">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-accent" />
                  {w}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <section className="mt-14">
        <h2 className="font-mono text-[11px] tracking-[0.35em] text-muted-foreground uppercase">
          Key Achievements
        </h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {awards.map((award) => (
            <article key={award.title} className="glass tilt-card rounded-xl p-6">
              <p className="neon-text font-display text-3xl font-bold">{award.place}</p>
              <h3 className="mt-4 text-lg leading-snug font-semibold">{award.title}</h3>
              <p className="mt-2 font-mono text-[11px] text-muted-foreground">{award.detail}</p>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
