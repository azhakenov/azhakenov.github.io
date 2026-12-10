import { Link } from "react-router-dom";
import { profile, links } from "@/content/site";

const linkClass = "underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="container mx-auto px-4 py-10 lg:px-8">
        <div className="mx-auto flex max-w-5xl flex-col gap-6 text-[0.95rem] sm:flex-row sm:justify-between">
          <p className="max-w-sm text-muted-foreground">
            <span className="font-semibold text-foreground">{profile.name}</span>
            <br />
            {profile.department}, {profile.institution}
            <br />
            {profile.location}
          </p>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 sm:justify-end">
            <Link to="/research" className={linkClass}>
              Research
            </Link>
            <Link to="/teaching" className={linkClass}>
              Teaching
            </Link>
            <Link to="/about" className={linkClass}>
              About
            </Link>
            <a href={links.cv} className={linkClass}>
              CV
            </a>
            <a href={links.email} className={linkClass}>
              Email
            </a>
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>
              LinkedIn
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
