export type Course = {
  id: string;
  program: string;
  field: string;
  universityId: string;
  university: string;
  city: string;
  country: "Germany" | "Austria";
  degree: "Bachelor" | "Master";
  durationMonths: number;
  language: "English" | "German" | "English/German";
  tuitionPerYear: number; // EUR, 0 = free (public)
  ielts: number;
  ranking: number;
  intake: string[];
  tags: string[];
};

export const fields = [
  "Computer Science",
  "Business Administration",
  "Data Science",
  "Artificial Intelligence",
  "Mechanical Engineering",
  "Civil Engineering",
  "Medicine",
  "Nursing",
  "Finance",
  "Psychology",
] as const;

type Uni = { id: string; name: string; city: string; country: "Germany" | "Austria"; rank: number; lowFee: boolean };

const unis: Uni[] = [
  { id: "tum", name: "Technical University of Munich", city: "Munich", country: "Germany", rank: 28, lowFee: false },
  { id: "lmu", name: "Ludwig Maximilian University of Munich", city: "Munich", country: "Germany", rank: 59, lowFee: false },
  { id: "rwth", name: "RWTH Aachen University", city: "Aachen", country: "Germany", rank: 99, lowFee: false },
  { id: "heidelberg", name: "Heidelberg University", city: "Heidelberg", country: "Germany", rank: 87, lowFee: true },
  { id: "humboldt", name: "Humboldt University of Berlin", city: "Berlin", country: "Germany", rank: 120, lowFee: false },
  { id: "vienna", name: "University of Vienna", city: "Vienna", country: "Austria", rank: 130, lowFee: true },
  { id: "tugraz", name: "Graz University of Technology", city: "Graz", country: "Austria", rank: 270, lowFee: true },
  { id: "jku", name: "Johannes Kepler University Linz", city: "Linz", country: "Austria", rank: 320, lowFee: true },
];

const uMap = Object.fromEntries(unis.map((u) => [u.id, u]));

// [uniId, field, degree, program, lang, durationMonths]
type Row = [string, string, "Bachelor" | "Master", string, Course["language"], number];

const rows: Row[] = [
  ["tum", "Computer Science", "Master", "M.Sc. Informatics", "English", 24],
  ["tum", "Computer Science", "Bachelor", "B.Sc. Informatics", "German", 36],
  ["tum", "Artificial Intelligence", "Master", "M.Sc. Robotics, Cognition & Intelligence", "English", 24],
  ["tum", "Data Science", "Master", "M.Sc. Data Engineering & Analytics", "English", 24],
  ["tum", "Mechanical Engineering", "Master", "M.Sc. Mechanical Engineering", "English/German", 24],
  ["tum", "Mechanical Engineering", "Bachelor", "B.Sc. Mechanical Engineering", "German", 36],
  ["tum", "Civil Engineering", "Master", "M.Sc. Civil Engineering", "English", 24],
  ["tum", "Finance", "Master", "M.Sc. Finance & Information Management", "English", 24],
  ["tum", "Business Administration", "Master", "M.Sc. Management & Technology", "English", 24],

  ["lmu", "Business Administration", "Master", "M.Sc. Management", "English", 24],
  ["lmu", "Psychology", "Master", "M.Sc. Psychology", "German", 24],
  ["lmu", "Psychology", "Bachelor", "B.Sc. Psychology", "German", 36],
  ["lmu", "Medicine", "Bachelor", "Human Medicine (Staatsexamen)", "German", 72],
  ["lmu", "Data Science", "Master", "M.Sc. Data Science", "English", 24],
  ["lmu", "Finance", "Master", "M.Sc. Economics", "English", 24],
  ["lmu", "Computer Science", "Bachelor", "B.Sc. Computer Science", "German", 36],

  ["rwth", "Mechanical Engineering", "Master", "M.Sc. Mechanical Engineering", "German", 24],
  ["rwth", "Mechanical Engineering", "Bachelor", "B.Sc. Mechanical Engineering", "German", 36],
  ["rwth", "Civil Engineering", "Master", "M.Sc. Civil Engineering", "English", 24],
  ["rwth", "Civil Engineering", "Bachelor", "B.Sc. Civil Engineering", "German", 36],
  ["rwth", "Computer Science", "Master", "M.Sc. Computer Science", "English", 24],
  ["rwth", "Data Science", "Master", "M.Sc. Data Science", "English", 24],
  ["rwth", "Artificial Intelligence", "Master", "M.Sc. Artificial Intelligence", "English", 24],

  ["heidelberg", "Medicine", "Bachelor", "Human Medicine (Staatsexamen)", "German", 72],
  ["heidelberg", "Nursing", "Bachelor", "B.Sc. Nursing Science", "German", 36],
  ["heidelberg", "Nursing", "Master", "M.Sc. Nursing Science", "German", 24],
  ["heidelberg", "Psychology", "Master", "M.Sc. Psychology", "English", 24],
  ["heidelberg", "Data Science", "Master", "M.Sc. Data & Computer Science", "English", 24],
  ["heidelberg", "Computer Science", "Bachelor", "B.Sc. Applied Computer Science", "English", 36],

  ["humboldt", "Business Administration", "Bachelor", "B.Sc. Business Administration", "German", 36],
  ["humboldt", "Finance", "Master", "M.Sc. Finance & Accounting", "English", 24],
  ["humboldt", "Psychology", "Bachelor", "B.Sc. Psychology", "German", 36],
  ["humboldt", "Computer Science", "Master", "M.Sc. Computer Science", "English", 24],
  ["humboldt", "Data Science", "Master", "M.Sc. Statistics", "English", 24],

  ["vienna", "Business Administration", "Master", "M.Sc. International Business", "English", 24],
  ["vienna", "Business Administration", "Bachelor", "B.Sc. Business Administration", "German", 36],
  ["vienna", "Psychology", "Master", "M.Sc. Psychology", "English/German", 24],
  ["vienna", "Computer Science", "Master", "M.Sc. Computer Science", "English", 24],
  ["vienna", "Finance", "Master", "M.Sc. Banking & Finance", "English", 24],
  ["vienna", "Data Science", "Master", "M.Sc. Data Science", "English", 24],
  ["vienna", "Medicine", "Bachelor", "Human Medicine", "German", 72],

  ["tugraz", "Computer Science", "Master", "M.Sc. Computer Science", "English", 24],
  ["tugraz", "Computer Science", "Bachelor", "B.Sc. Computer Science", "German", 36],
  ["tugraz", "Artificial Intelligence", "Master", "M.Sc. Computer Science (AI track)", "English", 24],
  ["tugraz", "Mechanical Engineering", "Master", "M.Sc. Mechanical Engineering", "English/German", 24],
  ["tugraz", "Civil Engineering", "Master", "M.Sc. Civil Engineering & Structural Eng.", "German", 24],
  ["tugraz", "Data Science", "Master", "M.Sc. Computational Social Systems", "English", 24],

  ["jku", "Artificial Intelligence", "Master", "M.Sc. Artificial Intelligence", "English", 24],
  ["jku", "Artificial Intelligence", "Bachelor", "B.Sc. Artificial Intelligence", "English", 36],
  ["jku", "Data Science", "Master", "M.Sc. Data Science", "English", 24],
  ["jku", "Business Administration", "Master", "M.Sc. Management", "English", 24],
  ["jku", "Finance", "Master", "M.Sc. Finance & Accounting", "English", 24],
  ["jku", "Computer Science", "Bachelor", "B.Sc. Computer Science", "English", 36],
  ["jku", "Nursing", "Bachelor", "B.Sc. Nursing Science", "German", 36],
];

function feeFor(u: Uni, degree: "Bachelor" | "Master"): number {
  // German publics: free (small semester fee ~350). Austrian publics: ~1452/yr for non-EU.
  if (u.country === "Germany") return 0;
  return 1452;
}

function ieltsFor(degree: "Bachelor" | "Master", lang: Course["language"]): number {
  if (lang === "German") return 0; // German-taught -> TestDaF instead
  return degree === "Master" ? 6.5 : 6.0;
}

export const courses: Course[] = rows.map((r, i) => {
  const [uid, field, degree, program, lang, dur] = r;
  const u = uMap[uid];
  return {
    id: `${uid}-${i}`,
    program,
    field,
    universityId: uid,
    university: u.name,
    city: u.city,
    country: u.country,
    degree,
    durationMonths: dur,
    language: lang,
    tuitionPerYear: feeFor(u, degree),
    ielts: ieltsFor(degree, lang),
    ranking: u.rank,
    intake: dur === 72 ? ["October"] : ["October", "April"],
    tags: [field, degree, u.country],
  };
});

export const languages = ["English", "German", "English/German"] as const;
export const degrees = ["Bachelor", "Master"] as const;
export const countries = ["Germany", "Austria"] as const;
