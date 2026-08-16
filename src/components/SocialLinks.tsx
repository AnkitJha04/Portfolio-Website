import { FiBox, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { SiFiverr } from "react-icons/si";
import { profile } from "@/data/portfolio";
import { gmailComposeUrl } from "@/lib/mail";

export const socialLinks = [
  { label: "Email", href: gmailComposeUrl(), handle: profile.contact.email, Icon: FiMail },
  { label: "GitHub", href: profile.contact.github, handle: "AnkitJha04", Icon: FiGithub },
  { label: "LinkedIn", href: profile.contact.linkedin, handle: "ankitjha2707", Icon: FiLinkedin },
  { label: "Fiverr", href: profile.contact.fiverr, handle: "ankitjha", Icon: SiFiverr },
  { label: "Cults3D", href: profile.contact.cults3d, handle: "@ankitjha", Icon: FiBox },
] as const;

const iconButtonClass =
  "glass magnetic flex h-10 w-10 items-center justify-center rounded-md text-muted-foreground hover:text-primary";

export function SocialIconLinks({
  className = "contents",
  buttonClassName = iconButtonClass,
}: {
  className?: string;
  buttonClassName?: string;
}) {
  return (
    <div className={className}>
      {socialLinks.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className={buttonClassName}
        >
          <Icon className="h-4 w-4" />
        </a>
      ))}
    </div>
  );
}
