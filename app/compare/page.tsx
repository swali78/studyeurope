import type { Metadata } from "next";
import { PageHero } from "@/components/site/section";
import { Comparison } from "@/components/compare/comparison";
import { CtaBand } from "@/components/site/cta-band";

export const metadata: Metadata = {
  title: "Germany vs Austria — Where Should You Study?",
  description:
    "Compare Germany and Austria for international students: tuition fees, cost of living, job opportunities, post-study work visas, language requirements and education quality.",
};

export default function ComparePage() {
  return (
    <>
      <PageHero
        eyebrow="Germany vs Austria"
        title="Which destination fits you best?"
        subtitle="A side-by-side comparison across the factors that matter most to international students."
      />
      <section className="container py-14">
        <Comparison />
      </section>
      <CtaBand
        title="Still torn between the two?"
        subtitle="Talk to an advisor who'll weigh your goals, budget and career plans to recommend the right country and program."
      />
    </>
  );
}
