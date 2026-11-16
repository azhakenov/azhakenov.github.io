import { news } from "@/content/news";

export function News() {
  return (
    <section className="py-12 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-display text-2xl font-bold mb-5">News</h2>
          <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-[6.5rem_1fr]">
            {news.map((item) => (
              <div key={item.text} className="contents">
                <dt className="text-sm font-semibold text-primary sm:pt-0.5">{item.date}</dt>
                <dd className="text-muted-foreground leading-relaxed">
                  {item.text}
                  {item.link && (
                    <>
                      {" "}
                      <a
                        href={item.link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline whitespace-nowrap"
                      >
                        {item.link.label}
                      </a>
                    </>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
