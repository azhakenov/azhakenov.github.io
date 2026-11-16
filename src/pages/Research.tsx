import { Layout } from "@/components/layout/Layout";
import { Seo } from "@/components/layout/Seo";
import { ResearchHeader } from "@/components/research/Header";
import { Overview } from "@/components/research/Overview";
import { SelectedWorkGrid } from "@/components/research/SelectedWorkGrid";
import { Publications } from "@/components/research/Publications";
import { InProgress } from "@/components/research/InProgress";
import { Talks } from "@/components/research/Talks";

const Research = () => {
  return (
    <Layout>
      <Seo path="/research" />
      <ResearchHeader />
      <Overview />
      <section id="selected-work" className="pb-14 bg-background scroll-mt-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display text-3xl font-bold mb-8">Selected Work</h2>
            <SelectedWorkGrid />
          </div>
        </div>
      </section>
      <Publications />
      <InProgress />
      <Talks />
    </Layout>
  );
};

export default Research;
