import type { Metadata } from "next";
import { PageHero } from "@/components/site/section";
import { UniversityCard } from "@/components/cards";
import { Stagger, Reveal } from "@/components/reveal";
import { CtaBand } from "@/components/site/cta-band";
import { universities } from "@/lib/data/universities";

export const metadata: Metadata = {
  title: "Public Universities in Germany & Austria",
  description:
    "Explore top public universities in Germany and Austria — rankings, programs offered, locations and tuition. Find the right institution for your study abroad goals.",
};

export default function UniversitiesPage() {
  const germany = universities.filter((u) => u.country === "Germany");
  const austria = universities.filter((u) => u.country === "Austria");
  return (
    <>
      <PageHero
        eyebrow="Universities"
        title="Public universities, ranked & reviewed"
        subtitle="Tuition-free and low-cost institutions with global reputations. Save your favourites to compare later."
      />
      <section className="container py-12">
        <div className="mb-6 flex items-center gap-3">
          <span className="text-2xl">🇩🇪</span>
          <h2 className="font-display text-2xl font-semibold">Germany</h2>
          <span className="text-sm text-muted-foreground">{germany.length} universities</span>
        </div>
        <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {germany.map((u) => <Reveal key={u.id}><UniversityCard u={u} /></Reveal>)}
        </Stagger>
      </section>
      <section className="container py-12">
        <div className="mb-6 flex items-center gap-3">
          <span className="text-2xl">🇦🇹</span>
          <h2 className="font-display text-2xl font-semibold">Austria</h2>
          <span className="text-sm text-muted-foreground">{austria.length} universities</span>
        </div>
        <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {austria.map((u) => <Reveal key={u.id}><UniversityCard u={u} /></Reveal>)}
        </Stagger>
      </section>
      <CtaBand
        title="Want help choosing between universities?"
        subtitle="Book a free consultation — we'll compare your shortlist on cost, ranking, admission odds and career outcomes."
      />
    </>
  );
}
