import { highlights } from "@/content/research";
import { HighlightCard } from "@/components/research/HighlightCard";

/** Cards with a figure span the full width; text-only cards pair up, and a lone one spans too. */
export function SelectedWorkGrid() {
  const loneTextCard = highlights.filter((h) => !h.image).length === 1;
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {highlights.map((highlight) => (
        <div key={highlight.title} className={highlight.image || loneTextCard ? "md:col-span-2" : undefined}>
          <HighlightCard highlight={highlight} />
        </div>
      ))}
    </div>
  );
}
