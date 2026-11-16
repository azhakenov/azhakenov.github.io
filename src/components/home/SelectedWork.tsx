import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SelectedWorkGrid } from "@/components/research/SelectedWorkGrid";

export function SelectedWork() {
  return (
    <section className="pb-16 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-baseline justify-between mb-5">
            <h2 className="font-display text-2xl font-bold">Selected Work</h2>
            <Link to="/research#publications" className="flex items-center text-sm font-medium text-primary hover:underline">
              All publications <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
          <SelectedWorkGrid />
        </div>
      </div>
    </section>
  );
}
