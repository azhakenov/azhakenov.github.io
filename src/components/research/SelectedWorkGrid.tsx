import { highlights } from "@/content/research";
import { HighlightCard } from "@/components/research/HighlightCard";

/** The card with a figure spans the full width; the text-only cards sit side by side. */
export function SelectedWorkGrid() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {highlights.map((highlight) => (
        <div key={highlight.title} className={highlight.image ? "md:col-span-2" : undefined}>
          <HighlightCard highlight={highlight} />
        </div>
      ))}
    </div>
  );
}
