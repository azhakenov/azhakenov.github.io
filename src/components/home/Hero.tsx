import profilePhoto from "@/assets/profile-photo.jpg";
import { profile, links, marketLine } from "@/content/site";
import { heroSummary } from "@/content/bio";

const actions = [
  { label: "CV (PDF)", href: links.cv, external: false, primary: true },
  { label: "Email", href: links.email, external: false },
  { label: "arXiv", href: links.arxiv, external: true },
  { label: "INSPIRE", href: links.inspire, external: true },
  ...(links.scholar ? [{ label: "Google Scholar", href: links.scholar, external: true }] : []),
  { label: "ORCID", href: links.orcid, external: true },
];

export function Hero() {
  return (
    <section className="border-b border-border/60 bg-card py-12 lg:py-16">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-[1fr_auto] md:items-center md:gap-12">
          <div className="space-y-4">
            <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">{profile.name}</h1>
            <p className="text-lg font-medium text-foreground/90">
              <span className="block">{profile.role}</span>
              <span className="block">
                {profile.institution} · Advisor: {profile.advisor} · Ph.D. expected {profile.expectedDefense}
              </span>
            </p>
            {marketLine && (
              <p className="inline-block rounded-md border border-primary/30 bg-primary/5 px-3 py-1 text-sm font-medium text-primary">
                {marketLine}
              </p>
            )}
            <p className="max-w-2xl text-[1.05rem] leading-relaxed text-muted-foreground">{heroSummary}</p>

            <div className="flex flex-wrap gap-2 pt-1">
              {actions.map((action) => (
                <a
                  key={action.label}
                  href={action.href}
                  {...(action.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className={
                    action.primary
                      ? "rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                      : "rounded-md border border-border px-4 py-2 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
                  }
                >
                  {action.label}
                </a>
              ))}
            </div>
          </div>

          <div className="order-first md:order-none">
            <div className="h-40 w-40 overflow-hidden rounded-2xl border border-border shadow-soft md:h-56 md:w-56">
              <img
                src={profilePhoto}
                alt={`Portrait of ${profile.name}`}
                className="h-full w-full origin-[72%_22%] scale-[1.45] object-cover object-[72%_22%]"
                width={644}
                height={848}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
