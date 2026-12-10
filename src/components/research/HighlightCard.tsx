import type { Highlight } from "@/content/research";

export function HighlightCard({ highlight }: { highlight: Highlight }) {
  return (
    <article className="grid gap-x-10 gap-y-5 border-t border-border pt-7 md:grid-cols-[minmax(0,40rem)_1fr]">
      <div>
        <h3 className="mb-3 text-2xl font-semibold">{highlight.title}</h3>
        <div className="whitespace-pre-line">{highlight.description}</div>
        {(highlight.links.length > 0 || highlight.status) && (
          <ul className="mt-4 space-y-1 text-[0.95rem]">
            {highlight.links.map((link) => (
              <li key={link.url}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
                >
                  {link.label}
                </a>
              </li>
            ))}
            {highlight.status && <li className="italic text-muted-foreground">{highlight.status}</li>}
          </ul>
        )}
      </div>
      {highlight.image && (
        <div className="self-start rounded-sm bg-white p-3 md:max-w-sm">
          <img src={highlight.image} alt={highlight.imageAlt ?? ""} className="h-auto w-full" loading="lazy" />
        </div>
      )}
    </article>
  );
}
