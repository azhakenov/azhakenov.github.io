import { news } from "@/content/news";

export function News() {
  return (
    <section className="py-14">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-6 text-3xl font-semibold">News</h2>
          <dl className="grid gap-x-8 gap-y-3 sm:grid-cols-[6rem_minmax(0,40rem)]">
            {news.map((item) => (
              <div key={item.text} className="contents">
                <dt className="text-muted-foreground lining-nums">{item.date}</dt>
                <dd>
                  {item.text}
                  {item.link && (
                    <>
                      {" "}
                      <a
                        href={item.link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="whitespace-nowrap text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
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
