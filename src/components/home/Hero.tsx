import { useRef } from "react";
import profilePhoto from "@/assets/profile-photo.jpg";
import { profile, links, marketLine } from "@/content/site";
import { heroSummary } from "@/content/bio";
import { SpinChain } from "@/components/home/SpinChain";

const profiles = [
  { label: "Email", href: links.email, external: false },
  { label: "arXiv", href: links.arxiv, external: true },
  { label: "INSPIRE", href: links.inspire, external: true },
  ...(links.scholar ? [{ label: "Google Scholar", href: links.scholar, external: true }] : []),
  { label: "ORCID", href: links.orcid, external: true },
];

export function Hero() {
  const column = useRef<HTMLDivElement>(null);

  return (
    <section className="overflow-hidden border-b border-border pb-14 pt-10 lg:pt-14">
      <div className="container mx-auto px-4 lg:px-8">
        <div ref={column} className="mx-auto flex max-w-5xl items-end justify-between gap-6">
          <div>
            <h1 className="text-[2.6rem] font-semibold leading-none tracking-tight sm:text-6xl">{profile.name}</h1>
            <p className="mt-4 max-w-xl text-lg leading-snug">
              PhD candidate in theoretical condensed matter physics at {profile.institution}, working with{" "}
              {profile.advisor}.
            </p>
          </div>
          <img
            src={profilePhoto}
            alt={`Portrait of ${profile.name}`}
            className="hidden h-28 w-28 shrink-0 rounded-sm object-cover object-[72%_22%] sm:block"
            width={644}
            height={848}
          />
        </div>
      </div>

      <figure className="mt-2">
        <SpinChain alignTo={column} />
        <div className="container mx-auto px-4 lg:px-8">
          <figcaption className="mx-auto mt-2 max-w-5xl">
            <p className="max-w-2xl text-sm text-muted-foreground">
              A spin-½ impurity at the edge of a half-infinite Heisenberg chain, drawn schematically. Flip a spin by
              clicking it and the flip splits into two spinons. Above <i>J</i> = 4/3 the cloud that screens the
              impurity collapses into a mode bound to the edge.
            </p>
          </figcaption>
        </div>
      </figure>

      <div className="container mx-auto px-4 lg:px-8">
        <div className="mx-auto mt-10 max-w-5xl">
          <p className="max-w-[40rem] text-xl leading-relaxed">{heroSummary}</p>
          {marketLine && (
            <p className="mt-5 max-w-[40rem] text-lg font-semibold">
              I expect my Ph.D. in {profile.expectedDefense} and am looking for a postdoctoral position starting in
              Fall 2027.
            </p>
          )}
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a
              href={links.cv}
              className="rounded-sm bg-primary px-5 py-2 font-semibold text-primary-foreground hover:bg-primary/90"
            >
              Download CV
            </a>
            {profiles.map((item) => (
              <a
                key={item.label}
                href={item.href}
                {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
