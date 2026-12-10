import { highlights } from "@/content/research";
import { HighlightCard } from "@/components/research/HighlightCard";

export function SelectedWorkGrid() {
  return (
    <div className="space-y-10">
      {highlights.map((highlight) => (
        <HighlightCard key={highlight.title} highlight={highlight} />
      ))}
    </div>
  );
}
