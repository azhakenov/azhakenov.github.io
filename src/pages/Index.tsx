import { Layout } from "@/components/layout/Layout";
import { Seo } from "@/components/layout/Seo";
import { Hero } from "@/components/home/Hero";
import { News } from "@/components/home/News";
import { SelectedWork } from "@/components/home/SelectedWork";

const Index = () => {
  return (
    <Layout>
      <Seo path="/" />
      <Hero />
      <News />
      <SelectedWork />
    </Layout>
  );
};

export default Index;
