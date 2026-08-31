import { createFileRoute, Link } from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { ClientOnly } from "@/components/ClientOnly";
import { SocialIconLinks } from "@/components/SocialLinks";
import { profile, stats } from "@/data/portfolio";
import portrait from "@/assets/Ankit.jpg";

const HeroScene = lazy(() => import("@/components/three/HeroScene"));

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ankit Jha — Automation & Robotics Engineer" },
      {
        name: "description",
        content:
          "Portfolio of Ankit Jha, Automation & Robotics Engineer building autonomous systems, embedded AI and custom flight hardware.",
      },
      { property: "og:title", content: "Ankit Jha — Autonomous Systems Architect" },
      {
        property: "og:description",
        content:
          "Autonomous drones, embedded AI, kinematics engines and research-grade robotics systems.",
      },
    ],
  }),
  component: Index,
});

function TypedRoles() {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const full = profile.roles[index % profile.roles.length]!;
    const done = !deleting && text === full;
    const cleared = deleting && text === "";
    const delay = done ? 1600 : cleared ? 200 : deleting ? 28 : 55;

    const timer = setTimeout(() => {
      if (done) return setDeleting(true);
      if (cleared) {
        setDeleting(false);
        setIndex((i) => i + 1);
        return;
      }
      setText(deleting ? full.slice(0, text.length - 1) : full.slice(0, text.length + 1));
    }, delay);
    return () => clearTimeout(timer);
  }, [text, deleting, index]);

  return (
    <p className="font-mono text-sm break-words text-primary sm:text-base">
      {text}
      <span className="animate-caret ml-0.5 inline-block">_</span>
    </p>
  );
}

function Index() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <div className="tech-grid absolute inset-0" aria-hidden />
      <div className="absolute inset-0">
        <ClientOnly>
          <Suspense fallback={null}>
            <HeroScene />
          </Suspense>
        </ClientOnly>
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: "radial-gradient(70% 50% at 50% 45%, transparent, var(--background) 92%)",
        }}
      />

      <div className="pointer-events-none relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col justify-between px-5 pt-32 pb-16 sm:px-10 sm:pt-36">
        <div className="animate-rise flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <p className="font-mono text-[10px] tracking-[0.18em] text-muted-foreground uppercase sm:text-[11px] sm:tracking-[0.45em]">
              Autonomous Systems / Embedded AI / Kinematics
            </p>
            <h1 className="mt-5 text-[clamp(2.75rem,14vw,8rem)] leading-[0.9] font-bold break-words">
              <span className="block">{profile.firstName}</span>
              <span className="neon-text block">{profile.lastName}</span>
            </h1>
            <div className="mt-6 min-h-6">
              <TypedRoles />
            </div>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground">
              {profile.tagline}
            </p>

            <div className="pointer-events-auto mt-9 flex flex-wrap items-center gap-3">
              <Link
                to="/projects"
                className="magnetic inline-flex items-center gap-2 rounded-md px-6 py-3 font-display text-xs font-semibold tracking-[0.18em] text-primary-foreground uppercase"
                style={{ background: "var(--gradient-neon)" }}
              >
                Featured Systems <FiArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="glass-soft magnetic inline-flex items-center gap-2 rounded-md px-6 py-3 font-display text-xs font-semibold tracking-[0.18em] text-foreground uppercase"
              >
                Initiate Contact
              </Link>
              <SocialIconLinks buttonClassName="glass-soft magnetic flex h-11 w-11 items-center justify-center rounded-md text-muted-foreground hover:text-foreground" />
            </div>
          </div>
          <div className="glass pointer-events-auto relative mx-auto w-full max-w-64 overflow-hidden rounded-2xl lg:mx-0">
            <div className="relative">
              <img
                src={portrait}
                alt="Portrait of Ankit Jha"
                width={900}
                height={1200}
                className="h-72 w-full object-cover object-top brightness-[1.15] contrast-[1.05] saturate-[0.95] sm:h-80"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to bottom, color-mix(in oklch, var(--primary) 10%, transparent) 0%, transparent 40%, color-mix(in oklch, var(--background) 92%, transparent) 100%)",
                }}
              />
            </div>
            <p className="-mt-6 border-t border-border px-4 py-3 font-mono text-[10px] tracking-[0.25em] text-muted-foreground uppercase">
              Navi Mumbai, India
            </p>
          </div>
        </div>

        <div className="glass animate-rise mt-16 grid grid-cols-2 overflow-hidden rounded-2xl sm:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`px-5 py-5 sm:px-7 sm:py-6 ${
                i % 2 === 0 ? "border-r border-border" : ""
              } ${i < 2 ? "border-b border-border sm:border-b-0" : ""} sm:border-r sm:last:border-r-0`}
            >
              <p className="font-display text-2xl font-bold sm:text-3xl">{s.value}</p>
              <p className="mt-1 font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase sm:tracking-[0.25em]">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
