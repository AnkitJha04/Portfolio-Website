import { createFileRoute, Link } from "@tanstack/react-router";
import { FiArrowUpRight } from "react-icons/fi";
import { PageShell } from "@/components/PageShell";
import { profile, skillMatrix, stats } from "@/data/portfolio";
import labImg from "@/assets/lab.jpg";
import workbenchImg from "@/assets/workbench.jpg";
import portrait from "@/assets/Ankit.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Ankit Jha — Automation & Robotics Engineer" },
      {
        name: "description",
        content:
          "The story and skill matrix of Ankit Jha: hardware, software, AI/ML and CAD capabilities behind end-to-end autonomous systems.",
      },
      { property: "og:title", content: "About — Ankit Jha" },
      {
        property: "og:description",
        content: "From custom PCBs and kinematic control to localized LLMs — building autonomous tools and resilient systems.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

function About() {
  return (
    <PageShell
      eyebrow="Profile / 01"
      title="About"
      intro="Translating digital intelligence into physical execution — from custom PCBs and kinematic control to localized LLMs."
    >
      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <div className="glass overflow-hidden rounded-2xl">
          <img
            src={portrait}
            alt="Portrait of Ankit Jha on the VESIT campus"
            width={900}
            height={1200}
            className="h-56 w-full object-cover object-top sm:h-[26rem] lg:h-full lg:min-h-[28rem]"
          />
        </div>
        <div className="glass overflow-hidden rounded-2xl">
          <img
            src={labImg}
            alt="Futuristic robotics research lab with a robotic arm and holographic schematics"
            width={1200}
            height={800}
            loading="lazy"
            className="h-44 w-full object-cover sm:h-56"
          />
          <div className="border-t border-border p-6 sm:p-8">
            <p className="text-base leading-relaxed text-foreground/90 sm:text-lg">
              {profile.bio}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="glass rounded-xl p-5">
            <p className="font-display text-2xl font-bold sm:text-3xl">{s.value}</p>
            <p className="mt-1 font-mono text-[10px] tracking-[0.22em] text-muted-foreground uppercase">
              {s.label}
            </p>
          </div>
        ))}
      </div>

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

      <section className="mt-14 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <div className="glass overflow-hidden rounded-2xl">
          <img
            src={workbenchImg}
            alt="Engineering workbench with oscilloscope, custom PCBs and a drone frame"
            width={1200}
            height={800}
            loading="lazy"
            className="h-56 w-full object-cover sm:h-72"
          />
          <p className="border-t border-border px-6 py-4 font-mono text-[10px] tracking-[0.25em] text-muted-foreground uppercase">
            Where the coffee goes cold and the solder stays hot
          </p>
        </div>
        <div className="glass flex flex-col justify-between rounded-2xl p-7">
          <div>
            <h2 className="font-display text-2xl font-semibold">Where to next</h2>
            <div className="neon-rule mt-4" />
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              The academic record sits on the Education page, the roles on Experience, and the
              systems themselves on Projects. The Contact page carries my cover letter and a
              downloadable CV.
            </p>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/projects"
              className="magnetic inline-flex items-center gap-2 rounded-md px-5 py-3 font-display text-xs font-semibold tracking-[0.18em] text-primary-foreground uppercase"
              style={{ background: "var(--gradient-neon)" }}
            >
              Projects <FiArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="glass-soft magnetic inline-flex items-center gap-2 rounded-md px-5 py-3 font-display text-xs font-semibold tracking-[0.18em] uppercase"
            >
              Contact & CV
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
