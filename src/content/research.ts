import multichannelScKondo from "@/assets/multichannel-sc-kondo.png";

export interface HighlightLink {
  label: string;
  url: string;
}

export interface Highlight {
  title: string;
  description: string;
  links: HighlightLink[];
  /** Short line under the links, e.g. where the work stands or was presented. */
  status?: string;
  image?: string;
  imageAlt?: string;
}

export const highlights: Highlight[] = [
  {
    title: "Thermodynamics in a split Hilbert space",
    description: `At a critical coupling, an impurity at the edge of a chain or a one-dimensional superconductor binds a mode of its own. The Hilbert space then splits into towers of states built on distinct boundary configurations, each with finite thermodynamic weight, and the standard thermodynamic Bethe ansatz misses them.

Summing over the towers gives the correct impurity free energy, and accounts for the non-monotonic impurity entropy seen numerically at strong coupling. We worked this out for a superconducting wire, its multichannel version, the Heisenberg chain, and the spin-s chain.`,
    links: [
      { label: "One-dimensional superconductor — Phys. Rev. B 113, 195155", url: "https://arxiv.org/abs/2508.19330" },
      { label: "Multichannel leads — Phys. Rev. B 113, 165130", url: "https://arxiv.org/abs/2512.11965" },
      { label: "Heisenberg chain — arXiv:2508.19334", url: "https://arxiv.org/abs/2508.19334" },
      { label: "Kondo spin-s chain — arXiv:2608.12453", url: "https://arxiv.org/abs/2608.12453" },
    ],
    image: multichannelScKondo,
    imageAlt:
      "Plot of impurity residual entropy versus temperature on a log scale, for four boundary-parameter values: all curves rise from ln(√3) at low temperature toward ln 2 at high temperature, with the largest parameter value briefly overshooting ln 2 before settling back down.",
  },
  {
    title: "A quasi-local charge at the edge",
    description: `Are the towers a device for counting states, or something an operator can detect? For the same Heisenberg chain, Prosen found an exactly conserved quasi-local edge operator that appears above a critical impurity coupling, and left open why it exists.

We identify it as the edge charge Q = 4P − 1, where P projects onto the tower built on the boundary bound mode. The threshold is the coupling at which that tower appears, the tower holds a quarter of the Hilbert space, and in exact diagonalization P is exponentially localized at the edge. Which other models with towers carry such a charge is open.`,
    links: [
      { label: "Prosen's edge mode — arXiv:2603.17835", url: "https://arxiv.org/abs/2603.17835" },
    ],
    status: "With P. Kattel and N. Andrei, in preparation.",
  },
  {
    title: "Impurity entropy beyond unitarity",
    description: `For a unitary boundary the g-theorem makes the boundary entropy decrease along the renormalization-group flow, and every proof of it rests on unitarity. We ask what survives without it, in PT-symmetric Kondo models that remain exactly solvable.

The entropy flow stays monotonic while the spectrum is real and a single tower survives. Once the spectrum splits into several towers the flow overshoots and undershoots, while still connecting the same fixed points as the Hermitian flow.`,
    links: [
      { label: "PT-symmetric quantum impurity model — arXiv:2606.28495", url: "https://arxiv.org/abs/2606.28495" },
      { label: "PT-symmetric multichannel Kondo — arXiv:2608.04083", url: "https://arxiv.org/abs/2608.04083" },
    ],
    status: "Mathematical Physics Seminar, UCLA, November 2026.",
  },
];
