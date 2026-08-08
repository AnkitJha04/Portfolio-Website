import type { ReactNode } from "react";

export function PageShell({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <main className="tech-grid relative min-h-screen px-5 pt-28 pb-32 sm:px-10">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] opacity-60"
        style={{
          background:
            "radial-gradient(60% 60% at 50% 0%, color-mix(in oklab, var(--glow-primary) 22%, transparent), transparent 70%)",
        }}
      />
      <div className="relative mx-auto max-w-6xl">
        <header className="animate-rise">
          <p className="font-mono text-[11px] tracking-[0.4em] text-primary uppercase">
            {eyebrow}
          </p>
          <h1 className="mt-4 text-4xl font-bold sm:text-6xl">{title}</h1>
          {intro && (
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              {intro}
            </p>
          )}
          <div className="neon-rule mt-8" />
        </header>
        <div className="mt-14">{children}</div>
      </div>
    </main>
  );
}