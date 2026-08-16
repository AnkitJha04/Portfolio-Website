import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { FiBox, FiX } from "react-icons/fi";
import { SiFiverr } from "react-icons/si";

export type ExpandableItem = {
  id: string;
  title: string;
  subtitle?: string | undefined;
  meta?: string | undefined;
  oneLiner: string;
  detail: string;
  tags?: readonly string[] | undefined;
  image?: string | undefined;
  links?: readonly { label: string; href: string }[] | undefined;
};

function Tags({ tags }: { tags?: readonly string[] | undefined }) {
  if (!tags?.length) return null;
  return (
    <div className="mt-5 flex flex-wrap gap-2">
      {tags.map((tag) => (
        <span
          key={tag}
          className="glass-soft rounded-md px-3 py-1.5 font-mono text-[10px] tracking-[0.15em] text-foreground/80 uppercase"
        >
          {tag}
        </span>
      ))}
    </div>
  );
}

function ItemLinks({ links }: { links?: readonly { label: string; href: string }[] | undefined }) {
  if (!links?.length) return null;
  return (
    <div className="mt-6 flex flex-wrap gap-3">
      {links.map((link) => {
        const Icon = link.label === "Fiverr" ? SiFiverr : FiBox;
        return (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="glass-soft magnetic inline-flex items-center gap-2 rounded-md px-4 py-2.5 font-mono text-[10px] tracking-[0.2em] text-foreground uppercase hover:text-primary"
          >
            <Icon className="h-4 w-4" />
            {link.label}
          </a>
        );
      })}
    </div>
  );
}

export function ExpandableCardGrid({
  items,
  className = "grid gap-6 md:grid-cols-2",
}: {
  items: ExpandableItem[];
  className?: string;
}) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = items.find((i) => i.id === activeId) ?? null;

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActiveId(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  return (
    <>
      <div className={className}>
        {items.map((item) => (
          <motion.button
            key={item.id}
            layoutId={`card-${item.id}`}
            onClick={() => setActiveId(item.id)}
            type="button"
            className="glass group relative overflow-hidden rounded-2xl text-left transition-colors hover:border-primary/50"
          >
            {item.image && (
              <motion.div
                layoutId={`image-${item.id}`}
                className="relative h-48 overflow-hidden sm:h-56"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  width={1200}
                  height={800}
                  loading="lazy"
                  className="h-full w-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-100"
                />
                <div
                  aria-hidden
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, transparent 30%, color-mix(in oklab, var(--background) 88%, transparent))",
                  }}
                />
              </motion.div>
            )}
            <div className="p-6">
              {item.meta && (
                <motion.p
                  layoutId={`meta-${item.id}`}
                  className="font-mono text-[10px] tracking-[0.3em] text-primary uppercase"
                >
                  {item.meta}
                </motion.p>
              )}
              <motion.h3
                layoutId={`title-${item.id}`}
                className="mt-3 font-display text-xl font-semibold"
              >
                {item.title}
              </motion.h3>
              {item.subtitle && (
                <motion.p
                  layoutId={`subtitle-${item.id}`}
                  className="mt-1 font-mono text-[11px] tracking-[0.18em] text-muted-foreground uppercase"
                >
                  {item.subtitle}
                </motion.p>
              )}
              <div className="neon-rule mt-4" />
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {item.oneLiner}
              </p>
              <span className="mt-5 inline-block font-mono text-[10px] tracking-[0.25em] text-primary uppercase">
                Expand →
              </span>
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveId(null)}
              className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            />
            <motion.div
              layoutId={`card-${active.id}`}
              role="dialog"
              aria-modal="true"
              aria-label={active.title}
              className="glass relative max-h-[86vh] w-full max-w-2xl overflow-y-auto overflow-x-hidden rounded-2xl"
            >
              {active.image && (
                <motion.div
                  layoutId={`image-${active.id}`}
                  className="relative h-52 overflow-hidden sm:h-64"
                >
                  <img
                    src={active.image}
                    alt={active.title}
                    className="h-full w-full object-cover"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, transparent 35%, color-mix(in oklab, var(--background) 90%, transparent))",
                    }}
                  />
                </motion.div>
              )}
              <button
                type="button"
                onClick={() => setActiveId(null)}
                aria-label="Close"
                className="glass-soft absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-md text-foreground"
              >
                <FiX className="h-4 w-4" />
              </button>
              <div className="p-7 sm:p-9">
                {active.meta && (
                  <motion.p
                    layoutId={`meta-${active.id}`}
                    className="font-mono text-[10px] tracking-[0.3em] text-primary uppercase"
                  >
                    {active.meta}
                  </motion.p>
                )}
                <motion.h3
                  layoutId={`title-${active.id}`}
                  className="mt-3 font-display text-3xl font-bold"
                >
                  {active.title}
                </motion.h3>
                {active.subtitle && (
                  <motion.p
                    layoutId={`subtitle-${active.id}`}
                    className="mt-1 font-mono text-[11px] tracking-[0.18em] text-muted-foreground uppercase"
                  >
                    {active.subtitle}
                  </motion.p>
                )}
                <div className="neon-rule mt-5" />
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12 }}
                  className="mt-5 text-sm leading-relaxed text-foreground/85"
                >
                  {active.detail}
                </motion.p>
                <Tags tags={active.tags} />
                <ItemLinks links={active.links} />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
