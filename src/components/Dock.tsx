import { Link, useRouterState } from "@tanstack/react-router";
import { navItems } from "@/data/portfolio";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

export function Dock() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 py-5 sm:px-10">
        <Link to="/" className="pointer-events-auto">
          <Logo />
        </Link>
        <div className="pointer-events-auto flex items-center gap-3">
          <span className="hidden font-mono text-[10px] tracking-[0.3em] text-muted-foreground sm:block">
            NAVI MUMBAI / IN
          </span>
          <ThemeToggle />
        </div>
      </header>

      <nav className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-3 sm:bottom-7">
        <ul className="glass pointer-events-auto flex items-center gap-0.5 rounded-xl p-1.5">
          {navItems.map((item) => {
            const active = pathname === item.to;
            return (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className={`relative block rounded-lg px-3 py-2 font-display text-[11px] font-medium tracking-[0.16em] uppercase transition-colors sm:px-4 sm:text-xs ${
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
    </>
  );
}