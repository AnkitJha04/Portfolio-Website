import { Link } from "@tanstack/react-router";
import { Logo } from "@/components/Logo";
import { SocialIconLinks } from "@/components/SocialLinks";
import { profile } from "@/data/portfolio";

const pages = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/experience", label: "Experience" },
  { to: "/projects", label: "Projects" },
  { to: "/research", label: "Research" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteFooter() {
  return (
    <footer className="relative z-10 px-4 pb-16 sm:px-10 sm:pb-24">
      <div className="glass-soft mx-auto flex max-w-6xl min-w-0 flex-col gap-8 rounded-2xl p-5 sm:p-9 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-4">
          <Logo />
          <div>
            <p className="font-display text-sm font-semibold tracking-[0.2em] uppercase">
              {profile.firstName} {profile.lastName}
            </p>
            <p className="mt-1 font-mono text-[10px] tracking-[0.25em] text-muted-foreground uppercase">
              {profile.contact.location}
            </p>
          </div>
        </div>

        <nav className="flex flex-wrap gap-x-6 gap-y-2">
          {pages.map((p) => (
            <Link
              key={p.to}
              to={p.to}
              className="font-mono text-[11px] tracking-[0.2em] text-muted-foreground uppercase transition-colors hover:text-primary"
            >
              {p.label}
            </Link>
          ))}
        </nav>

        <div className="flex min-w-0 flex-wrap items-center gap-3">
          <SocialIconLinks />
        </div>
      </div>
    </footer>
  );
}
