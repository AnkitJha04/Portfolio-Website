import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { ExpandableCardGrid } from "@/components/ExpandableCard";
import { projects } from "@/data/portfolio";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Autonomous & Embedded Systems | Ankit Jha" },
      {
        name: "description",
        content:
          "Software and hardware systems by Ankit Jha: Forge local AI agent, CodeChat, AstroView, Ecogaurd, LiteWing drone, aeroponics tower, NeuroMentor and more.",
      },
      { property: "og:title", content: "Projects — Ankit Jha" },
      {
        property: "og:description",
        content: "Ten software and hardware systems built end to end.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Projects,
});

const groups = ["Software Systems", "Hardware & Embedded"] as const;

function Projects() {
  return (
    <PageShell
      eyebrow="Systems / 04"
      title="Projects"
      intro="Click any system to expand it into a full brief — software agents, perception stacks and custom hardware."
    >
      {groups.map((group, gi) => (
        <section key={group} className={gi === 0 ? "" : "mt-16"}>
          <h2 className="font-mono text-[11px] tracking-[0.35em] text-muted-foreground uppercase">
            {group}
          </h2>
          <div className="neon-rule mt-4 mb-8" />
          <ExpandableCardGrid
            items={projects
              .filter((p) => p.group === group)
              .map((p) => ({
                id: p.id,
                title: p.title,
                meta: group,
                oneLiner: p.oneLiner,
                detail: p.detail,
                tags: p.tags,
                image: p.image,
              }))}
            className="grid gap-6 md:grid-cols-2 xl:grid-cols-3"
          />
        </section>
      ))}
    </PageShell>
  );
}
