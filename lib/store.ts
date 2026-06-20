"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Lead = {
  id: string;
  name: string;
  email: string;
  phone: string;
  country: string;
  course: string;
  destination: string;
  type: string;
  createdAt: string;
};

export type AssessmentResult = {
  id: string;
  fields: string[];
  country: string;
  qualification: string;
  budget: string;
  industry: string;
  createdAt: string;
};

type StoreState = {
  savedCourses: string[];
  savedUniversities: string[];
  leads: Lead[];
  assessments: AssessmentResult[];
  checklist: Record<string, boolean>;
  toggleCourse: (id: string) => void;
  toggleUniversity: (id: string) => void;
  addLead: (lead: Lead) => void;
  addAssessment: (a: AssessmentResult) => void;
  toggleChecklist: (key: string) => void;
};

export const defaultChecklist: { key: string; label: string }[] = [
  { key: "shortlist", label: "Shortlist 3–5 programs" },
  { key: "language", label: "Take IELTS / TestDaF" },
  { key: "docs", label: "Prepare transcripts & CV" },
  { key: "motivation", label: "Write motivation letter" },
  { key: "apply", label: "Submit applications (uni-assist)" },
  { key: "blocked", label: "Open blocked account" },
  { key: "visa", label: "Book visa appointment" },
  { key: "housing", label: "Arrange student housing" },
];

export const useStore = create<StoreState>()(
  persist(
    (set) => ({
      savedCourses: [],
      savedUniversities: [],
      leads: [],
      assessments: [],
      checklist: {},
      toggleCourse: (id) =>
        set((s) => ({
          savedCourses: s.savedCourses.includes(id)
            ? s.savedCourses.filter((c) => c !== id)
            : [...s.savedCourses, id],
        })),
      toggleUniversity: (id) =>
        set((s) => ({
          savedUniversities: s.savedUniversities.includes(id)
            ? s.savedUniversities.filter((c) => c !== id)
            : [...s.savedUniversities, id],
        })),
      addLead: (lead) => set((s) => ({ leads: [lead, ...s.leads] })),
      addAssessment: (a) => set((s) => ({ assessments: [a, ...s.assessments] })),
      toggleChecklist: (key) =>
        set((s) => ({ checklist: { ...s.checklist, [key]: !s.checklist[key] } })),
    }),
    { name: "studypath-store" }
  )
);
