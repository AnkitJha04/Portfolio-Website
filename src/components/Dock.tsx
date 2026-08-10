import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { navItems } from "@/data/portfolio";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

export function Dock() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-5">
      <div className="glass mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-xl px-4 py-2.5 sm:px-5">
        <Link to="/" className="shrink-0">
          <Logo />
        </Link>

        <nav className="hidden lg:block">
          <ul className="flex items-center gap-0.5">
            {navItems.map((item) => {
              const active = pathname === item.to;
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className={`relative block rounded-lg px-3 py-2 font-display text-[11px] font-medium tracking-[0.14em] uppercase transition-colors ${
                      active
                        ? "text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {active && (
                      <span
                        className="absolute inset-0 -z-10 rounded-lg"
                        style={{ background: "var(--gradient-neon)" }}
                      />
                    )}
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <span className="hidden font-mono text-[10px] tracking-[0.3em] text-muted-foreground xl:block">
            NAVI MUMBAI / IN
          </span>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            className="glass-soft flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:text-foreground lg:hidden"
          >
            {open ? <FiX className="h-4 w-4" /> : <FiMenu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="glass animate-rise mx-auto mt-2 max-w-6xl rounded-xl p-2 lg:hidden">
          <ul className="grid grid-cols-2 gap-1">
            {navItems.map((item) => {
              const active = pathname === item.to;
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className={`block rounded-lg px-3 py-2.5 font-display text-[11px] font-medium tracking-[0.14em] uppercase ${
                      active
                        ? "text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                    style={active ? { background: "var(--gradient-neon)" } : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
