import trophyPhoto from "@/assets/goal-diggers-trophy-abay.jpg";
import goalkeeperPhoto from "@/assets/goc-best-gk-2021.jpg";
import { Layout } from "@/components/layout/Layout";
import { Seo } from "@/components/layout/Seo";
import { aboutBio, outsidePhysics } from "@/content/bio";
import { education } from "@/content/education";
import { awards } from "@/content/awards";

const photos = [
  { src: trophyPhoto, alt: "Abay holding the league trophy after a Goal Diggers final", caption: "Goal Diggers, Fall 2025 league winners" },
  { src: goalkeeperPhoto, alt: "Abay with a best-goalkeeper trophy and a match ball", caption: "Best Goalkeeper, Game of the Century, MIPT 2021" },
];

const About = () => {
  const academicAwards = awards.filter((award) => award.type === "Academic");

  return (
    <Layout>
      <Seo path="/about" />
      <section className="border-b border-border/60 bg-card py-12">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto space-y-4">
            <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">About</h1>
            {aboutBio.map((paragraph, i) => (
              <p key={i} className="text-[1.05rem] text-foreground/85 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto grid gap-10 md:grid-cols-2">
            <div>
              <h2 className="font-display text-2xl font-bold mb-4">Education</h2>
              <ul className="space-y-4">
                {education.map((item) => (
                  <li key={item.degree}>
                    <p className="font-semibold">{item.degree}</p>
                    <p className="text-sm text-muted-foreground">
                      {item.institution}, {item.period}
                      {item.advisor ? ` · Advisor: ${item.advisor}` : ""}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold mb-4">Awards</h2>
              <ul className="space-y-4">
                {academicAwards.map((award) => (
                  <li key={award.title}>
                    <p className="font-semibold">{award.title}</p>
                    <p className="text-sm text-muted-foreground">
                      {award.organization}, {award.year}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="sports" className="py-12 bg-card scroll-mt-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto grid gap-8 md:grid-cols-[1fr_auto] md:items-start">
            <div>
              <h2 className="font-display text-2xl font-bold mb-4">Outside physics</h2>
              <p className="text-muted-foreground leading-relaxed">{outsidePhysics}</p>
            </div>
            <div className="flex gap-4">
              {photos.map((photo) => (
                <figure key={photo.caption} className="w-36 sm:w-44">
                  <img src={photo.src} alt={photo.alt} loading="lazy" className="aspect-[3/4] w-full rounded-lg object-cover" />
                  <figcaption className="mt-2 text-xs text-muted-foreground">{photo.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
