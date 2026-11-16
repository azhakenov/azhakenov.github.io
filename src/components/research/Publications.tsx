import { publicationsSnapshot, type Publication } from "@/content/publications";
import { links } from "@/content/site";
import { formatAuthor, formatJournal, formatTitle, journalYear } from "@/lib/format";

function Entry({ pub }: { pub: Publication }) {
  const href = pub.arxivId ? `https://arxiv.org/abs/${pub.arxivId}` : pub.inspireUrl;
  return (
    <li className="pl-2">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="font-display text-lg font-semibold leading-snug text-foreground hover:text-primary transition-colors"
      >
        {formatTitle(pub.title)}
      </a>
      <p className="text-sm text-muted-foreground mt-0.5">
        {pub.authors.map((author, i) => (
          <span key={author}>
            {author.startsWith("Zhakenov") ? (
              <strong className="font-semibold text-foreground">{formatAuthor(author)}</strong>
            ) : (
              formatAuthor(author)
            )}
            {i < pub.authors.length - 1 ? ", " : ""}
          </span>
        ))}
      </p>
      <p className="text-sm mt-0.5 flex flex-wrap gap-x-3">
        {pub.journal &&
          (pub.doi ? (
            <a href={`https://doi.org/${pub.doi}`} target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-primary hover:underline">
              {formatJournal(pub.journal)}
            </a>
          ) : (
            <span className="text-foreground">{formatJournal(pub.journal)}</span>
          ))}
        {pub.arxivId && (
          <a href={`https://arxiv.org/abs/${pub.arxivId}`} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
            arXiv:{pub.arxivId}
          </a>
        )}
      </p>
    </li>
  );
}

function Group({ title, pubs }: { title: string; pubs: Publication[] }) {
  if (pubs.length === 0) return null;
  return (
    <div>
      <h3 className="font-display text-xl font-semibold text-muted-foreground mb-4">{title}</h3>
      <ol className="list-decimal space-y-5 pl-5 marker:text-muted-foreground marker:text-sm">
        {pubs.map((pub) => (
          <Entry key={pub.id} pub={pub} />
        ))}
      </ol>
    </div>
  );
}

export function Publications() {
  const all = publicationsSnapshot.publications;
  // Sort is stable, so within a year INSPIRE's most-recent-first order is kept.
  const published = all.filter((p) => p.journal).sort((a, b) => journalYear(b.journal) - journalYear(a.journal));
  const preprints = all.filter((p) => !p.journal);

  return (
    <section id="publications" className="py-14 bg-card scroll-mt-20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-3xl font-bold mb-8">Publications</h2>
          <div className="space-y-10">
            <Group title="Peer-reviewed" pubs={published} />
            <Group title="Preprints" pubs={preprints} />
          </div>
          <p className="mt-8 text-xs text-muted-foreground">
            List generated from{" "}
            <a href={links.inspire} target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">
              INSPIRE-HEP
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
