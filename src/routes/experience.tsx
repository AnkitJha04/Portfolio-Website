import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { experience } from "@/data/portfolio";

export const Route = createFileRoute("/experience")({
  head: () => ({
    meta: [
      { title: "Experience Timeline — Ankit Jha" },
      {
        name: "description",
        content:
          "Engineering timeline: founding hardware intern at PathX, hardware R&D at Prosmart Concepts, robotics software at Acceluss Robotics, independent consulting.",
      },
      { property: "og:title", content: "Experience — Ankit Jha" },
      {
        property: "og:description",
        content: "Drone infrastructure, medical devices, cobot control interfaces and consulting.",
      },
    ],
  }),
  component: Experience,
});

function Experience() {
  return (
    <PageShell
      eyebrow="Deployment Log / 02"
      title="Experience"
      intro="A scroll-linked record of the systems, teams and hardware programmes I have shipped."
    >
      <ol className="relative border-l border-border pl-6 sm:pl-10">
        {experience.map((entry, i) => (
          <li key={entry.company} className="relative pb-12 last:pb-0">
            <span
              className="absolute -left-[31px] mt-2 h-3 w-3 rotate-45 sm:-left-[47px]"
              style={{ background: "var(--gradient-neon)" }}
            />
            <span className="font-mono text-[11px] tracking-[0.3em] text-primary">
              {String(i + 1).padStart(2, "0")} / {entry.period.toUpperCase()}
            </span>
            <article className="glass tilt-card mt-4 rounded-xl p-7">
              <h2 className="text-2xl font-semibold sm:text-3xl">{entry.company}</h2>
              <p className="mt-1 font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">
                {entry.role}
              </p>
              <div className="neon-rule mt-5" />
              <p className="mt-5 text-sm text-foreground/85">{entry.summary}</p>
              <ul className="mt-5 space-y-2.5">
                {entry.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-accent" />
                    {h}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2">
                {entry.stack.map((tag) => (
                  <span
                    key={tag}
                    className="glass-soft rounded-md px-3 py-1.5 font-mono text-[10px] tracking-[0.15em] uppercase"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          </li>
        ))}
      </ol>
    </PageShell>
  );
}