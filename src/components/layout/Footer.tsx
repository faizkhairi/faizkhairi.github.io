import { useSyncExternalStore } from "react";
import { Github, Linkedin, Mail, Package } from "lucide-react";
import { profile } from "@/data/portfolio";

const links = [
  { icon: Github, href: profile.github, label: "GitHub" },
  { icon: Linkedin, href: profile.linkedin, label: "LinkedIn" },
  { icon: Package, href: profile.npm, label: "npm" },
  { icon: Mail, href: `mailto:${profile.email}`, label: "Email" },
];

const subscribeNever = () => () => {};
const currentYear = () => new Date().getFullYear();
const buildYear = () => __BUILD_YEAR__;

export function Footer() {
  // Hydration and the server render use the build year, then the client switches to the clock.
  const year = useSyncExternalStore(subscribeNever, currentYear, buildYear);

  return (
    <footer className="border-t border-border/50 bg-muted/30">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 py-8 sm:flex-row sm:justify-between">
        <p className="text-sm text-muted-foreground">
          &copy; {year} {profile.name}. Built with React + Vite + Tailwind.
        </p>
        <div className="flex gap-4">
          {links.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-primary"
              aria-label={label}
            >
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
