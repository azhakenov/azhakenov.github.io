import { ExternalLink } from "lucide-react";
import type { Highlight } from "@/content/research";

export function HighlightCard({ highlight }: { highlight: Highlight }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-lg border border-border/70 bg-card md:flex-row">
      {highlight.image && (
        <div className="flex items-center justify-center bg-white p-4 md:w-2/5">
          <img
            src={highlight.image}
            alt={highlight.imageAlt ?? ""}
            className="h-auto max-h-72 w-full object-contain"
            loading="lazy"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-semibold mb-3">{highlight.title}</h3>
        <div className="text-muted-foreground leading-relaxed whitespace-pre-line">{highlight.description}</div>
        {(highlight.links.length > 0 || highlight.status) && (
          <div className="mt-auto pt-4 space-y-1.5 text-sm">
            {highlight.links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-1.5 text-primary hover:underline"
              >
                <ExternalLink className="mt-1 h-3 w-3 shrink-0" />
                <span>{link.label}</span>
              </a>
            ))}
            {highlight.status && <p className="text-muted-foreground italic">{highlight.status}</p>}
          </div>
        )}
      </div>
    </article>
  );
}
