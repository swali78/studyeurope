import type { Metadata } from "next";
import { PageHero } from "@/components/site/section";
import { EligibilityChecker } from "@/components/eligibility/checker";

export const metadata: Metadata = {
  title: "Eligibility Checker — Can You Study in Germany or Austria?",
  description:
    "Check your eligibility for public universities in Germany and Austria in seconds. Get matched universities, recommended programs, estimated costs and next steps.",
};

export default function EligibilityPage() {
  return (
    <>
      <PageHero
        eyebrow="Eligibility Checker"
        title="Will you get in? Find out now."
        subtitle="A free, instant assessment of your admission chances at public universities — with personalised next steps."
      />
      <section className="container py-14">
        <EligibilityChecker />
      </section>
    </>
  );
}
