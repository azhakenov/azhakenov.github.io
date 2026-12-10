import { researchOverview } from "@/content/bio";

export function Overview() {
  return (
    <section className="py-12 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-4">
          {researchOverview.map((paragraph, i) => (
            <p key={i} className="max-w-[42rem] text-lg leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
