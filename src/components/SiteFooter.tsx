import { Link } from "@tanstack/react-router";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { Logo } from "@/components/Logo";
import { profile } from "@/data/portfolio";
import { gmailComposeUrl } from "@/lib/mail";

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
    <footer className="relative z-10 px-5 pb-32 sm:px-10">
      <div className="glass-soft mx-auto flex max-w-6xl flex-col gap-8 rounded-2xl p-7 sm:p-9 lg:flex-row lg:items-center lg:justify-between">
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

        <div className="flex items-center gap-3">
          <a
            href={gmailComposeUrl()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Email"
            className="glass magnetic flex h-10 w-10 items-center justify-center rounded-md text-muted-foreground hover:text-primary"
          >
            <FiMail className="h-4 w-4" />
          </a>
          <a
            href={profile.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="glass magnetic flex h-10 w-10 items-center justify-center rounded-md text-muted-foreground hover:text-primary"
          >
            <FiGithub className="h-4 w-4" />
          </a>
          <a
            href={profile.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="glass magnetic flex h-10 w-10 items-center justify-center rounded-md text-muted-foreground hover:text-primary"
          >
            <FiLinkedin className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
