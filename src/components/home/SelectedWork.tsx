import { Link } from "react-router-dom";
import { SelectedWorkGrid } from "@/components/research/SelectedWorkGrid";

export function SelectedWork() {
  return (
    <section className="pb-20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-6 text-3xl font-semibold">Selected work</h2>
          <SelectedWorkGrid />
          <p className="mt-10 border-t border-border pt-6">
            <Link
              to="/research#publications"
              className="text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
            >
              See all publications and talks
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
