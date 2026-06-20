export type University = {
  id: string;
  name: string;
  shortName: string;
  city: string;
  country: "Germany" | "Austria";
  worldRanking: number;
  programsCount: number;
  founded: number;
  students: number;
  type: "Public";
  tuition: "Free" | "Low";
  highlights: string[];
  description: string;
  accent: string; // tailwind gradient classes
};

export const universities: University[] = [
  {
    id: "tum",
    name: "Technical University of Munich",
    shortName: "TUM",
    city: "Munich",
    country: "Germany",
    worldRanking: 28,
    programsCount: 178,
    founded: 1868,
    students: 52000,
    type: "Public",
    tuition: "Free",
    highlights: ["#1 in Germany", "Engineering powerhouse", "Strong industry ties"],
    description:
      "Germany's top technical university, renowned for engineering, computer science and natural sciences with deep links to BMW, Siemens and Airbus.",
    accent: "from-brand-700 to-brand-950",
  },
  {
    id: "lmu",
    name: "Ludwig Maximilian University of Munich",
    shortName: "LMU",
    city: "Munich",
    country: "Germany",
    worldRanking: 59,
    programsCount: 210,
    founded: 1472,
    students: 51000,
    type: "Public",
    tuition: "Free",
    highlights: ["Nobel laureates", "Research intensive", "Broad disciplines"],
    description:
      "One of Europe's oldest and most prestigious universities, excelling in medicine, humanities, law and the sciences.",
    accent: "from-brand-600 to-brand-900",
  },
  {
    id: "rwth",
    name: "RWTH Aachen University",
    shortName: "RWTH",
    city: "Aachen",
    country: "Germany",
    worldRanking: 99,
    programsCount: 157,
    founded: 1870,
    students: 47000,
    type: "Public",
    tuition: "Free",
    highlights: ["Engineering elite", "Largest tech faculty", "Innovation hub"],
    description:
      "A leading European institution for engineering and technology, with one of the largest research budgets in Germany.",
    accent: "from-slate-600 to-brand-900",
  },
  {
    id: "heidelberg",
    name: "Heidelberg University",
    shortName: "Heidelberg",
    city: "Heidelberg",
    country: "Germany",
    worldRanking: 87,
    programsCount: 160,
    founded: 1386,
    students: 29000,
    type: "Public",
    tuition: "Low",
    highlights: ["Oldest in Germany", "Life sciences", "Medical research"],
    description:
      "Germany's oldest university and a global leader in medicine, life sciences and the humanities.",
    accent: "from-brand-800 to-indigo-950",
  },
  {
    id: "humboldt",
    name: "Humboldt University of Berlin",
    shortName: "Humboldt",
    city: "Berlin",
    country: "Germany",
    worldRanking: 120,
    programsCount: 145,
    founded: 1810,
    students: 35000,
    type: "Public",
    tuition: "Free",
    highlights: ["Capital city", "Humanities & social sciences", "Vibrant startup scene"],
    description:
      "A historic Berlin institution shaping modern academia, strong in social sciences, humanities and economics.",
    accent: "from-brand-700 to-slate-900",
  },
  {
    id: "vienna",
    name: "University of Vienna",
    shortName: "Uni Wien",
    city: "Vienna",
    country: "Austria",
    worldRanking: 130,
    programsCount: 188,
    founded: 1365,
    students: 90000,
    type: "Public",
    tuition: "Low",
    highlights: ["Oldest in Austria", "Largest in DACH", "Diverse programs"],
    description:
      "The largest university in the German-speaking world, offering an exceptional breadth of programs in the heart of Vienna.",
    accent: "from-rose-800 to-rose-950",
  },
  {
    id: "tugraz",
    name: "Graz University of Technology",
    shortName: "TU Graz",
    city: "Graz",
    country: "Austria",
    worldRanking: 270,
    programsCount: 92,
    founded: 1811,
    students: 13000,
    type: "Public",
    tuition: "Low",
    highlights: ["Tech specialist", "Strong CS & EE", "Industry partnerships"],
    description:
      "Austria's leading technical university focused on engineering, computer science and applied research.",
    accent: "from-emerald-800 to-emerald-950",
  },
  {
    id: "jku",
    name: "Johannes Kepler University Linz",
    shortName: "JKU Linz",
    city: "Linz",
    country: "Austria",
    worldRanking: 320,
    programsCount: 78,
    founded: 1966,
    students: 24000,
    type: "Public",
    tuition: "Low",
    highlights: ["AI & data science", "Modern campus", "Business & law"],
    description:
      "A modern Austrian university gaining global recognition for artificial intelligence, data science and business.",
    accent: "from-gold-600 to-gold-800",
  },
];

export const getUniversity = (id: string) => universities.find((u) => u.id === id);
