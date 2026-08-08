import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { awards, papers } from "@/data/portfolio";
import triphibiousImg from "@/assets/triphibious.jpg";

export const Route = createFileRoute("/research")({
  head: () => ({
    meta: [
      { title: "Research & Achievements — Ankit Jha" },
      {
        name: "description",
        content:
          "Research on triphibious robotics and EEG-based mental analysis, plus national hackathon awards including ROC 2025 at IIT Delhi.",
      },
      { property: "og:title", content: "Research & Achievements — Ankit Jha" },
      {
        property: "og:description",
        content: "Papers in progress and national robotics and AI competition results.",
      },
    ],
  }),
  component: Research,
});

function Research() {
  return (
    <PageShell
      eyebrow="Research / 04"
      title="Research & Achievements"
      intro="Papers in progress at the intersection of multi-domain mobility and neural human-machine interaction, alongside national competition results."
    >
      <div className="glass mb-12 overflow-hidden rounded-2xl">
        <img
          src={triphibiousImg}
          alt="Concept render of a multi-domain triphibious robot on a technical grid"
          width={1200}
          height={800}
          loading="lazy"
          className="h-56 w-full object-cover sm:h-80"
        />
        <p className="border-t border-border px-6 py-4 font-mono text-[10px] tracking-[0.25em] text-muted-foreground uppercase">
          Concept render — multi-domain mobility study (illustrative)
        </p>
      </div>

      <section>
        <h2 className="font-mono text-[11px] tracking-[0.35em] text-muted-foreground uppercase">
          Papers
        </h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {papers.map((paper) => (
            <article key={paper.title} className="glass tilt-card rounded-xl p-7">
              <span className="font-mono text-[10px] tracking-[0.3em] text-accent uppercase">
                {paper.status}
              </span>
              <h3 className="mt-4 text-2xl font-semibold">{paper.title}</h3>
              <p className="mt-2 font-mono text-[11px] tracking-[0.15em] text-primary uppercase">
                {paper.field}
              </p>
              <div className="neon-rule mt-5" />
              <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                {paper.abstract}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="font-mono text-[11px] tracking-[0.35em] text-muted-foreground uppercase">
          Awards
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