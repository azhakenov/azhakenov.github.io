import { links } from "@/content/site";
import { researchInterests } from "@/content/bio";

const identityLinks = [
  { label: "arXiv", href: links.arxiv },
  { label: "INSPIRE", href: links.inspire },
  ...(links.scholar ? [{ label: "Google Scholar", href: links.scholar }] : []),
  { label: "ORCID", href: links.orcid },
  { label: "CV (PDF)", href: links.cv },
];

const sections = [
  { label: "Selected work", id: "selected-work" },
  { label: "Publications", id: "publications" },
  { label: "In progress", id: "in-progress" },
  { label: "Talks", id: "talks" },
];

export function ResearchHeader() {
  return (
    <section className="border-b border-border/60 bg-card py-12">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-4">
          <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">Research</h1>
          <p className="text-lg text-muted-foreground leading-relaxed">{researchInterests}</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
            {identityLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                {link.label}
              </a>
            ))}
          </div>
          <nav aria-label="On this page" className="flex flex-wrap gap-x-5 gap-y-2 pt-2 text-sm text-muted-foreground">
            <span>On this page:</span>
            {sections.map((section) => (
              <a key={section.id} href={`#${section.id}`} className="hover:text-primary hover:underline">
                {section.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}
