import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { projects } from "@/data/portfolio";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Featured Systems — Ankit Jha" },
      {
        name: "description",
        content:
          "Featured engineering systems: LiteWing autonomous drone, Forge local AI agent, EEG cognitive tracking, AgriVision, kinematic HMI and a C# kinematics engine.",
      },
      { property: "og:title", content: "Featured Systems — Ankit Jha" },
      {
        property: "og:description",
        content: "Six flagship robotics, embedded and AI systems built end to end.",
      },
    ],
  }),
  component: Projects,
});

function Projects() {
  return (
    <PageShell
      eyebrow="Systems / 03"
      title="Featured Systems"
      intro="Hardware, firmware, perception and control — built end to end, from schematic to deployed intelligence."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {projects.map((p, i) => (
          <article
            key={p.id}
            className="glass tilt-card group relative overflow-hidden rounded-2xl"
          >
            <div className="relative h-56 overflow-hidden sm:h-64">
              <img
                src={p.image}
                alt={`${p.title} — ${p.category}`}
                loading="lazy"
                className="h-full w-full object-cover opacity-70 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-90"
              />
              <div
                aria-hidden
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, transparent 20%, color-mix(in oklab, var(--background) 92%, transparent))",
                }}
              />
              <div
                aria-hidden
                className="animate-scan absolute inset-x-0 top-0 h-16 opacity-0 group-hover:opacity-60"
                style={{
                  background:
                    "linear-gradient(180deg, transparent, color-mix(in oklab, var(--glow-primary) 35%, transparent), transparent)",
                }}
              />
              <span className="absolute top-4 left-5 font-mono text-[10px] tracking-[0.3em] text-primary uppercase">
                SYS_{String(i + 1).padStart(2, "0")} / {p.category}
              </span>
            </div>
            <div className="p-7">
              <h2 className="text-2xl font-semibold">{p.title}</h2>
              <div className="neon-rule mt-4" />
              <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                {p.description}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {p.tags.map((tag) => (
                  <span
                    key={tag}
                    className="glass-soft rounded-md px-3 py-1.5 font-mono text-[10px] tracking-[0.15em] uppercase"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </PageShell>
  );
}