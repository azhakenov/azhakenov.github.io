// Work under way that has no arXiv number yet, following the "current
// projects" paragraph of the CV. Keep this honest: these are projects, not
// papers — no titles that imply a preprint exists. The edge-charge entry is
// deliberately brief until the paper is out.

export interface InProgressItem {
  title: string;
  collaborators?: string;
  description: string;
}

export const inProgress: InProgressItem[] = [
  {
    title: "Hilbert-space splitting and a quasi-local edge charge",
    collaborators: "with P. Kattel and N. Andrei, in preparation",
    description:
      "What the towers of the boundary-impurity Heisenberg chain mean at the level of operators, and what that implies for dynamics near the edge.",
  },
  {
    title: "Impurity entropy of su(n) Kondo models in higher representations",
    description:
      "Higher-rank Kondo physics has mostly been studied with impurity and bulk in the fundamental representation. Using the classical fusion construction of su(n) R-matrices (Kulish, Reshetikhin, Sklyanin), I am computing the impurity entropy for impurities in antisymmetric representations. The SU(3) chain with a boundary impurity gives a critical ratio of impurity to bulk coupling, 4/3, separating collective screening from screening by a localized bound state.",
  },
  {
    title: "Kondo effect under weak Floquet measurement",
    collaborators: "with the group of J. H. Pixley",
    description:
      "The impurity in a Kondo model is measured weakly and periodically. The question is whether local monitoring of the impurity alone can drive a measurement-induced transition.",
  },
  {
    title: "Integrable structure of time-dependent BCS systems",
    collaborators: "with E. A. Yuzbashyan",
    description:
      "Non-equilibrium dynamics of time-dependent BCS systems and their relation to the Knizhnik–Zamolodchikov equations, extending the integrable structure from SU(2) to SU(3)-symmetric pairing models. Separately, a discrete-time path-integral treatment of functional determinants in Migdal–Eliashberg theory.",
  },
  {
    title: "Strongly correlated methods for large neural networks",
    collaborators: "with A. V. Morozov, since August 2026",
    description:
      "Large neural networks are highly connected, statistically correlated systems. We apply methods developed for strongly correlated systems in condensed matter and statistical physics to understand how they learn.",
  },
];
