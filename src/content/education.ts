export interface Education {
  degree: string;
  institution: string;
  location: string;
  period: string;
  advisor?: string;
  details: string;
}

export const education: Education[] = [
  {
    degree: "Ph.D. in Physics",
    institution: "Rutgers University",
    location: "New Brunswick, NJ",
    period: "2021 – 2027 (expected)",
    advisor: "Natan Andrei",
    details: "Research in integrable systems, impurity physics, and quantum many-body theory",
  },
  {
    degree: "M.Sc. (Hons) in Applied Mathematics and Physics",
    institution: "Moscow Institute of Physics and Technology (MIPT)",
    location: "Moscow, Russia",
    period: "2019 – 2021",
    advisor: "Vladimir Belavin",
    details: "Thesis on integrable structures in conformal field theory",
  },
  {
    degree: "B.Sc. in Applied Mathematics and Physics",
    institution: "Moscow Institute of Physics and Technology (MIPT)",
    location: "Moscow, Russia",
    period: "2015 – 2019",
    advisor: "Vladimir Belavin",
    details:
      "Research Assistant, Landau Institute for Theoretical Physics (Chernogolovka), 2018 – 2019: integrable bases in superconformal field theory",
  },
];
