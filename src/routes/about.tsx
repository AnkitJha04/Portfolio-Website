import { createFileRoute } from "@tanstack/react-router";
import { FiDownload } from "react-icons/fi";
import { PageShell } from "@/components/PageShell";
import { education, profile, skillMatrix, stats } from "@/data/portfolio";
import workbenchImg from "@/assets/workbench.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About & Resume — Ankit Jha" },
      {
        name: "description",
        content:
          "Interactive resume of Ankit Jha: hardware, software, AI/ML and CAD skill matrix, education at VESIT and leadership roles.",
      },
      { property: "og:title", content: "About & Interactive Resume — Ankit Jha" },
      {
        property: "og:description",
        content: "Skill matrix, education and leadership roles of a robotics engineer.",
      },
    ],
  }),
  component: About,
});

function About() {
  return (
    <PageShell eyebrow="Profile / 01" title="About & Interactive Resume" intro={profile.bio}>
      <div className="glass mb-12 overflow-hidden rounded-2xl">
        <img
          src={workbenchImg}
          alt="Engineering workbench with oscilloscope, custom PCBs and a drone frame"
          width={1400}
          height={900}
          loading="lazy"
          className="h-56 w-full object-cover sm:h-80"
        />
        <p className="border-t border-border px-6 py-4 font-mono text-[10px] tracking-[0.25em] text-muted-foreground uppercase">
          Bench setup — hardware bring-up, firmware debugging and PCB validation
        </p>
      </div>

      <button
        type="button"
        onClick={() => window.print()}
        className="magnetic inline-flex items-center gap-2 rounded-md px-5 py-3 font-display text-xs font-semibold tracking-[0.18em] text-primary-foreground uppercase"
        style={{ background: "var(--gradient-neon)" }}
      >
        <FiDownload className="h-4 w-4" /> Download PDF Resume
      </button>

      <section className="mt-14">
        <h2 className="font-mono text-[11px] tracking-[0.35em] text-muted-foreground uppercase">
          Skills Matrix
        </h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {skillMatrix.map((group) => (
            <article key={group.category} className="glass tilt-card rounded-xl p-6">
              <div className="flex items-baseline justify-between">
                <h3 className="text-xl font-semibold">{group.category}</h3>
                <span className="font-mono text-[10px] tracking-[0.3em] text-primary">
                  {group.code}
                </span>
              </div>
              <div className="neon-rule mt-4" />
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="glass-soft rounded-md px-3 py-1.5 font-mono text-[11px] text-foreground/85"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-14 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <article className="glass rounded-xl p-7">
          <h2 className="font-mono text-[11px] tracking-[0.35em] text-muted-foreground uppercase">
            Education
          </h2>
          <h3 className="mt-4 text-2xl font-semibold">{education.degree}</h3>
          <p className="mt-2 text-sm text-muted-foreground">{education.institution}</p>
          <div className="mt-5 flex flex-wrap gap-3 font-mono text-[11px] tracking-[0.2em] text-primary uppercase">
            <span>{education.period}</span>
            <span>/</span>
            <span>{education.cgpa}</span>
          </div>
          <ul className="mt-6 space-y-3">
            {education.roles.map((role) => (
              <li key={role} className="flex items-start gap-3 text-sm">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-primary" />
                {role}
              </li>
            ))}
          </ul>
        </article>

        <article className="glass rounded-xl p-7">
          <h2 className="font-mono text-[11px] tracking-[0.35em] text-muted-foreground uppercase">
            Metrics
          </h2>
          <dl className="mt-5 space-y-5">
            {stats.map((s) => (
              <div key={s.label} className="flex items-baseline justify-between gap-4">
                <dt className="font-mono text-[11px] tracking-[0.2em] text-muted-foreground uppercase">
                  {s.label}
                </dt>
                <dd className="font-display text-2xl font-bold">{s.value}</dd>
              </div>
            ))}
          </dl>
          <div className="neon-rule mt-6" />
          <p className="mt-5 font-mono text-[11px] leading-relaxed text-muted-foreground">
            BASE: {profile.contact.location}
          </p>
        </article>
      </section>
    </PageShell>
  );
}