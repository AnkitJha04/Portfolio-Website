import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { ExpandableCardGrid } from "@/components/ExpandableCard";
import { education, experience } from "@/data/portfolio";

export const Route = createFileRoute("/experience")({
  head: () => ({
    meta: [
      { title: "Experience — Ankit Jha, Robotics Engineer" },
      {
        name: "description",
        content:
          "Engineering experience: founding hardware intern at PathX, MedTech electronics at Hydralite, robotics software at Acceluss Robotics, plus freelance AI, PCB design and 3D CAD work.",
      },
      { property: "og:title", content: "Experience — Ankit Jha" },
      {
        property: "og:description",
        content:
          "Drone infrastructure, medical electronics, robotic arm control, freelance AI, PCB design and 3D CAD.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Experience,
});

function Experience() {
  const items = experience.map((e) => ({
    id: e.id,
    title: e.company,
    subtitle: e.role,
    meta: e.period,
    oneLiner: e.oneLiner,
    detail: e.detail,
    tags: e.stack,
    links: e.links,
  }));

  return (
    <PageShell
      eyebrow="Deployment Log / 03"
      title="Experience"
      intro="Select a role to expand the full brief."
    >
      <ExpandableCardGrid items={items} className="grid gap-6 md:grid-cols-2 lg:grid-cols-3" />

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
