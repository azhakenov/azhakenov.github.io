// Short dated items for the homepage. Newest first; keep it to five or six.

export interface NewsItem {
  date: string;
  text: string;
  link?: { label: string; url: string };
}

export const news: NewsItem[] = [
  {
    date: "Nov 2026",
    text: "Seminar at the UCLA Mathematical Physics Seminar: “Impurity entropy beyond unitarity.”",
  },
  {
    date: "Fall 2026",
    text: "Sole lecturer for Honors Physics III (PHY 273) at Rutgers.",
  },
  {
    date: "Aug 2026",
    text: "Two new preprints: the Kondo spin-s chain, and the breakdown of monotonic impurity entropy flow in PT-symmetric multichannel Kondo systems.",
    link: { label: "arXiv:2608.12453", url: "https://arxiv.org/abs/2608.12453" },
  },
  {
    date: "2026",
    text: "Two papers on thermodynamics in a split Hilbert space published in Phys. Rev. B (113, 195155 and 113, 165130).",
  },
  {
    date: "2026",
    text: "Peter Lindenfeld Graduate Fellowship, Rutgers, for excellence in academics, research, and teaching.",
  },
];
