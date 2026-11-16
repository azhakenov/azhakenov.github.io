import { talks } from "@/content/talks";

export function Talks() {
  return (
    <section id="talks" className="py-14 bg-card scroll-mt-20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-3xl font-bold mb-8">Talks</h2>
          <ul className="divide-y divide-border/60">
            {talks.map((talk) => (
              <li key={`${talk.title}-${talk.date}`} className="py-3 first:pt-0 sm:grid sm:grid-cols-[8.5rem_1fr] sm:gap-4">
                <p className="text-sm font-medium text-muted-foreground sm:pt-0.5">{talk.date}</p>
                <div>
                  <p className="font-display text-lg font-semibold leading-snug">{talk.title}</p>
                  <p className="text-sm text-muted-foreground">
                    {talk.type} ·{" "}
                    {talk.link ? (
                      <a href={talk.link} target="_blank" rel="noopener noreferrer" className="hover:text-primary hover:underline">
                        {talk.event}
                      </a>
                    ) : (
                      talk.event
                    )}
                    {" · "}
                    {talk.location}
                    {talk.note ? ` · ${talk.note}` : ""}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
