import type { Metadata } from "next";
import { PageHero } from "@/components/site/section";
import { CareerWizard } from "@/components/career/wizard";

export const metadata: Metadata = {
  title: "Career Guidance — Find the Right Course for You",
  description:
    "Take our free 2-minute career assessment to discover recommended courses, universities, career opportunities and salary ranges for studying in Germany & Austria.",
};

export default function CareerGuidancePage() {
  return (
    <>
      <PageHero
        eyebrow="Career Guidance"
        title="Discover your ideal study path"
        subtitle="Answer 5 quick questions and get matched to courses, universities and careers — with salary insights."
      />
      <section className="container py-14">
        <CareerWizard />
      </section>
    </>
  );
}
