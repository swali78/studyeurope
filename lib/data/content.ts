import {
  GraduationCap,
  Euro,
  Briefcase,
  Globe2,
  Languages,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

export const stats = [
  { label: "Students guided", value: "12,400+", sub: "since 2019" },
  { label: "Partner universities", value: "180+", sub: "across DACH" },
  { label: "Visa success rate", value: "96%", sub: "with our prep" },
  { label: "Avg. tuition saved", value: "€38k", sub: "vs. UK/US" },
];

export const whyGermany = [
  { icon: Euro, title: "Tuition-free public universities", text: "Most public universities charge no tuition fees, even for international students." },
  { icon: Briefcase, title: "18-month job-seeker visa", text: "Stay 18 months after graduation to find work — one of the most generous in Europe." },
  { icon: Globe2, title: "Europe's strongest economy", text: "Direct pipelines into BMW, Siemens, SAP, Bosch and a booming startup scene." },
  { icon: GraduationCap, title: "World-class engineering & research", text: "Home to TUM, RWTH and globally ranked research institutions." },
];

export const whyAustria = [
  { icon: Euro, title: "Low, predictable fees", text: "Public universities charge roughly €1,452/year for non-EU students — among the lowest in Europe." },
  { icon: ShieldCheck, title: "High quality of life", text: "Vienna is consistently ranked the world's most liveable city." },
  { icon: Briefcase, title: "12-month post-study visa", text: "Red-White-Red card pathway makes staying and working straightforward." },
  { icon: Languages, title: "Growing English programs", text: "Expanding catalogue of English-taught Master's in AI, business and data science." },
];

export const faqs = [
  {
    q: "Is studying in Germany really free for international students?",
    a: "At most public universities, yes — there are no tuition fees, only a small semester contribution (typically €150–350) covering administration and public transport. Austria charges a modest fee of around €1,452 per year for non-EU students.",
  },
  {
    q: "Do I need to speak German to study there?",
    a: "Not necessarily. There are hundreds of English-taught Master's and a growing number of Bachelor's programs. German-taught programs require proof of proficiency (TestDaF/DSH). We help you find programs that match your language profile.",
  },
  {
    q: "What are the typical admission requirements?",
    a: "A recognised secondary or bachelor's qualification, language proof (IELTS 6.0–6.5 for English programs), and for some fields an aptitude test or motivation letter. Our eligibility checker gives you a personalised readout in seconds.",
  },
  {
    q: "Can I work while studying?",
    a: "Yes. International students can work up to 120 full or 240 half days per year in Germany, and up to 20 hours/week during term in Austria.",
  },
  {
    q: "How long can I stay after graduation?",
    a: "Germany offers an 18-month job-seeker visa and Austria offers a 12-month residence permit to find qualified employment, both leading to longer-term work and residence pathways.",
  },
  {
    q: "How does StudyPath Europe help me?",
    a: "We match you to programs, check your eligibility, prepare your application and visa documents, and connect you with an advisor — free of charge for students. Book a consultation to get started.",
  },
];

export const testimonials = [
  {
    name: "Aarav Mehta",
    from: "India → TU Munich",
    program: "M.Sc. Data Engineering",
    quote: "StudyPath matched me to a fully funded English program and walked me through the visa. I'm now at TUM debt-free.",
  },
  {
    name: "Sofia Almeida",
    from: "Brazil → University of Vienna",
    program: "M.Sc. International Business",
    quote: "The eligibility checker saved me weeks. I knew exactly which universities I had a real chance at before applying.",
  },
  {
    name: "Daniel Okeke",
    from: "Nigeria → RWTH Aachen",
    program: "M.Sc. Mechanical Engineering",
    quote: "My advisor was incredible. From IELTS planning to blocked-account setup, every step was mapped out for me.",
  },
  {
    name: "Mai Tran",
    from: "Vietnam → JKU Linz",
    program: "M.Sc. Artificial Intelligence",
    quote: "I didn't even know JKU was a leader in AI. The career wizard pointed me there and it changed my trajectory.",
  },
];

export type ComparisonRow = {
  category: string;
  germany: string;
  austria: string;
  germanyScore: number; // 0-100
  austriaScore: number;
};

export const comparison: ComparisonRow[] = [
  { category: "Tuition Fees", germany: "€0 (most public)", austria: "~€1,452 / year", germanyScore: 98, austriaScore: 85 },
  { category: "Cost of Living", germany: "€934 / month avg", austria: "€1,000 / month avg", germanyScore: 82, austriaScore: 78 },
  { category: "Job Opportunities", germany: "Very high (largest EU economy)", austria: "High (strong DACH market)", germanyScore: 94, austriaScore: 84 },
  { category: "Post-Study Work Visa", germany: "18 months", austria: "12 months", germanyScore: 95, austriaScore: 80 },
  { category: "English Programs", germany: "1,500+ programs", austria: "Growing, 300+ programs", germanyScore: 90, austriaScore: 72 },
  { category: "Quality of Education", germany: "World-class, top 100 unis", austria: "Excellent, historic unis", germanyScore: 93, austriaScore: 86 },
];

export type CareerPath = {
  field: string;
  roles: string[];
  salaryMin: number;
  salaryMax: number;
  demand: "High" | "Very High" | "Growing";
  studyPath: string;
};

export const careerPaths: Record<string, CareerPath> = {
  "Computer Science": {
    field: "Computer Science",
    roles: ["Software Engineer", "Backend Developer", "Cloud Architect", "DevOps Engineer"],
    salaryMin: 55000,
    salaryMax: 95000,
    demand: "Very High",
    studyPath: "B.Sc. CS → M.Sc. CS → Working student → Full-time engineer",
  },
  "Artificial Intelligence": {
    field: "Artificial Intelligence",
    roles: ["ML Engineer", "AI Researcher", "Data Scientist", "Computer Vision Engineer"],
    salaryMin: 60000,
    salaryMax: 110000,
    demand: "Very High",
    studyPath: "B.Sc. CS/AI → M.Sc. AI → Research/Industry → Senior ML role",
  },
  "Data Science": {
    field: "Data Science",
    roles: ["Data Scientist", "Data Engineer", "Analytics Lead", "BI Specialist"],
    salaryMin: 55000,
    salaryMax: 90000,
    demand: "Very High",
    studyPath: "Quantitative Bachelor → M.Sc. Data Science → Analyst → Senior DS",
  },
  "Business Administration": {
    field: "Business Administration",
    roles: ["Management Consultant", "Product Manager", "Operations Lead", "Strategy Analyst"],
    salaryMin: 50000,
    salaryMax: 85000,
    demand: "High",
    studyPath: "B.Sc. Business → M.Sc. Management → Graduate program → Manager",
  },
  Finance: {
    field: "Finance",
    roles: ["Financial Analyst", "Investment Associate", "Risk Manager", "Controller"],
    salaryMin: 52000,
    salaryMax: 95000,
    demand: "High",
    studyPath: "B.Sc. Economics → M.Sc. Finance → Analyst → Associate",
  },
  "Mechanical Engineering": {
    field: "Mechanical Engineering",
    roles: ["Design Engineer", "R&D Engineer", "Automotive Specialist", "Project Engineer"],
    salaryMin: 52000,
    salaryMax: 88000,
    demand: "High",
    studyPath: "B.Sc. Mech Eng → M.Sc. Mech Eng → Trainee → Engineer",
  },
  "Civil Engineering": {
    field: "Civil Engineering",
    roles: ["Structural Engineer", "Site Manager", "Infrastructure Planner", "BIM Specialist"],
    salaryMin: 48000,
    salaryMax: 82000,
    demand: "High",
    studyPath: "B.Sc. Civil Eng → M.Sc. Civil Eng → Junior Engineer → Project Lead",
  },
  Medicine: {
    field: "Medicine",
    roles: ["Resident Physician", "Specialist Doctor", "Clinical Researcher", "Public Health Lead"],
    salaryMin: 58000,
    salaryMax: 120000,
    demand: "Very High",
    studyPath: "Staatsexamen Medicine → Residency → Specialist → Consultant",
  },
  Nursing: {
    field: "Nursing",
    roles: ["Registered Nurse", "ICU Nurse", "Nursing Manager", "Clinical Educator"],
    salaryMin: 38000,
    salaryMax: 62000,
    demand: "Very High",
    studyPath: "B.Sc. Nursing → Registration → Specialisation → Ward Lead",
  },
  Psychology: {
    field: "Psychology",
    roles: ["Clinical Psychologist", "HR Specialist", "UX Researcher", "Therapist"],
    salaryMin: 45000,
    salaryMax: 78000,
    demand: "Growing",
    studyPath: "B.Sc. Psychology → M.Sc. Psychology → Training → Licensed Psychologist",
  },
};

export const interestToField: { interest: string; fields: string[] }[] = [
  { interest: "Math & Logic", fields: ["Computer Science", "Data Science", "Finance"] },
  { interest: "Technology & Coding", fields: ["Computer Science", "Artificial Intelligence", "Data Science"] },
  { interest: "Building & Machines", fields: ["Mechanical Engineering", "Civil Engineering"] },
  { interest: "Business & Money", fields: ["Business Administration", "Finance"] },
  { interest: "Helping People", fields: ["Medicine", "Nursing", "Psychology"] },
  { interest: "Research & Science", fields: ["Artificial Intelligence", "Medicine", "Data Science"] },
];

export type NavLink = { label: string; href: string };
export const navLinks: NavLink[] = [
  { label: "Courses", href: "/courses" },
  { label: "Universities", href: "/universities" },
  { label: "Career Guidance", href: "/career-guidance" },
  { label: "Eligibility", href: "/eligibility" },
  { label: "Germany vs Austria", href: "/compare" },
  { label: "Dashboard", href: "/dashboard" },
];

export type IconItem = { icon: LucideIcon; title: string; text: string };
