import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { papers } from "@/data/portfolio";
import triphibiousImg from "@/assets/triphibious.jpg";
import neuroImg from "@/assets/neuro.jpg";

export const Route = createFileRoute("/research")({
  head: () => ({
    meta: [
      { title: "Research — EEG & Triphibious Robotics | Ankit Jha" },
      {
        name: "description",
        content:
          "Ongoing research by Ankit Jha on EEG-based mental health monitoring and a triphibious robot capable of air, land and water traversal.",
      },
      { property: "og:title", content: "Research — Ankit Jha" },
      {
        property: "og:description",
        content: "Two ongoing papers: neuro-cognitive interfaces and multi-domain mobility.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Research,
});

const images = [neuroImg, triphibiousImg];

function Research() {
  return (
    <PageShell
      eyebrow="Research / 05"
      title="Research"
      intro="Ongoing work at the intersection of neuro-cognitive human-machine interaction and multi-domain robotic mobility."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {papers.map((paper, i) => (
          <article key={paper.title} className="glass tilt-card overflow-hidden rounded-2xl">
            <img
              src={images[i]}
              alt={`${paper.title} — concept render`}
              width={1200}
              height={800}
              loading="lazy"
              className="h-52 w-full object-cover opacity-85"
            />
            <div className="border-t border-border p-7">
              <span className="font-mono text-[10px] tracking-[0.3em] text-accent uppercase">
                {paper.status}
              </span>
              <h2 className="mt-4 text-2xl font-semibold">{paper.title}</h2>
              <p className="mt-2 font-mono text-[11px] tracking-[0.15em] text-primary uppercase">
                {paper.field}
              </p>
              <div className="neon-rule mt-5" />
              <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                {paper.abstract}
              </p>
              <p className="mt-6 font-mono text-[10px] tracking-[0.25em] text-muted-foreground uppercase">
                Concept render — illustrative
              </p>
            </div>
          </article>
        ))}
      </div>
    </PageShell>
  );
}
