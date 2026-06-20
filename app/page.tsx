import Link from "next/link";
import {
  ArrowRight,
  Star,
  Compass,
  CheckCircle2,
  TrendingUp,
  Quote,
} from "lucide-react";
import { Reveal, Stagger } from "@/components/reveal";
import { SectionHeading } from "@/components/site/section";
import { CtaBand } from "@/components/site/cta-band";
import { HeroSearch } from "@/components/home/hero-search";
import { StatsBand } from "@/components/home/stats-band";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { LeadDialog } from "@/components/lead-dialog";
import { LeadForm } from "@/components/lead-form";
import { UniversityCard, CourseCard } from "@/components/cards";
import { universities } from "@/lib/data/universities";
import { courses } from "@/lib/data/courses";
import {
  whyGermany,
  whyAustria,
  faqs,
  testimonials,
} from "@/lib/data/content";

const popularCourses = courses.filter((c) => c.language !== "German").slice(0, 6);

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        {/* Background image (Unsplash) with a soft light overlay for a minimal look */}
        <div className="absolute inset-0 -z-10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2400&auto=format&fit=crop"
            alt="University campus building"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/85 to-background" />
        </div>
        <div className="container relative py-20 sm:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <Reveal delay={1}>
              <h1 className="font-display text-4xl font-medium leading-[1.04] tracking-tight text-brand-950 text-balance sm:text-6xl">
                Find your perfect university in{" "}
                <span className="ink-underline italic text-brand-900">Germany &amp; Austria</span>
              </h1>
            </Reveal>
            <Reveal delay={2}>
              <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                Explore public universities, discover career opportunities, and receive
                personalised guidance for your study abroad journey — most programs are
                tuition-free.
              </p>
            </Reveal>
            <Reveal delay={3}>
              <div className="mt-8">
                <HeroSearch />
              </div>
            </Reveal>
            <Reveal delay={4}>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <LeadDialog
                  type="Get Free Consultation"
                  trigger={<Button size="lg" variant="accent">Get Free Consultation <ArrowRight className="h-4 w-4" /></Button>}
                />
                <Button asChild size="lg" variant="outline">
                  <Link href="/career-guidance">Take the Career Quiz <Compass className="h-4 w-4" /></Link>
                </Button>
              </div>
            </Reveal>
          </div>

          {/* stats strip — animated count-up band */}
          <StatsBand />
        </div>
      </section>

      {/* WHY GERMANY / AUSTRIA */}
      <section className="container py-16">
        <div className="grid gap-8 lg:grid-cols-2">
          {[
            { code: "de", country: "Germany", title: "Why Study in Germany?", items: whyGermany },
            { code: "at", country: "Austria", title: "Why Study in Austria?", items: whyAustria },
          ].map((block, bi) => (
            <Reveal key={block.title} delay={bi}>
              <div className="group relative h-full overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-xl hover:shadow-brand-900/5">
                {/* Real flag watermark in the background */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  aria-hidden
                  alt=""
                  src={`https://flagcdn.com/w640/${block.code}.png`}
                  className="pointer-events-none absolute -right-10 -top-12 h-44 w-auto select-none rounded-xl object-cover opacity-[0.06] grayscale transition-all duration-500 group-hover:scale-105 group-hover:opacity-[0.14] group-hover:grayscale-0"
                />

                {/* Header */}
                <div className="relative border-b border-border/70 bg-gradient-to-br from-secondary/50 via-card to-card px-8 pb-6 pt-8">
                  <span className="inline-flex items-center gap-2 rounded-full border border-border bg-white/80 py-1 pl-1.5 pr-3 text-xs font-semibold uppercase tracking-wider text-brand-700 shadow-sm backdrop-blur">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      alt={`${block.country} flag`}
                      src={`https://flagcdn.com/w40/${block.code}.png`}
                      className="h-4 w-6 rounded-[3px] object-cover ring-1 ring-black/5"
                    />
                    {block.country}
                  </span>
                  <h2 className="mt-4 font-display text-2xl font-semibold text-brand-950">
                    {block.title}
                  </h2>
                </div>

                {/* Benefits */}
                <div className="relative space-y-5 px-8 py-7">
                  {block.items.map((it) => (
                    <div key={it.title} className="flex gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-900 text-white shadow-sm ring-1 ring-brand-900/10 transition-transform duration-300 group-hover:scale-[1.03]">
                        <it.icon className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="font-semibold text-brand-950">{it.title}</h3>
                        <p className="text-sm leading-relaxed text-muted-foreground">{it.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* POPULAR UNIVERSITIES */}
      <section className="container py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            align="left"
            eyebrow="Top public universities"
            title="Popular Universities"
            subtitle="Globally ranked, tuition-free or low-cost public institutions across Germany and Austria."
          />
          <Button asChild variant="ghost"><Link href="/universities">View all <ArrowRight className="h-4 w-4" /></Link></Button>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {universities.slice(0, 4).map((u) => (
            <UniversityCard key={u.id} u={u} />
          ))}
        </div>
      </section>

      {/* POPULAR COURSES */}
      <section className="container py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            align="left"
            eyebrow="In-demand programs"
            title="Popular Courses"
            subtitle="English-taught Master's and Bachelor's in the fields employers want most."
          />
          <Button asChild variant="ghost"><Link href="/courses">Browse all 50+ <ArrowRight className="h-4 w-4" /></Link></Button>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {popularCourses.map((c) => (
            <CourseCard key={c.id} c={c} />
          ))}
        </div>
      </section>

      {/* CAREER GUIDANCE */}
      <section className="container py-16">
        <Reveal>
          <div className="grid items-center gap-10 rounded-3xl border border-border bg-gradient-to-br from-gold-50 via-card to-card p-8 sm:p-12 lg:grid-cols-2">
            <div>
              <Badge variant="gold">Career Guidance</Badge>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl text-balance">
                Not sure what to study? Let our wizard map your path.
              </h2>
              <p className="mt-4 text-muted-foreground">
                Answer 5 quick questions about your interests, qualifications and budget. We&apos;ll
                recommend courses, universities, career opportunities and an expected salary range —
                in under two minutes.
              </p>
              <ul className="mt-6 space-y-3">
                {["Personalised course & university matches", "Career paths with salary ranges", "A suggested step-by-step study path"].map((t) => (
                  <li key={t} className="flex items-center gap-3 text-sm font-medium">
                    <CheckCircle2 className="h-5 w-5 text-emerald-600" /> {t}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg"><Link href="/career-guidance">Start Career Quiz <Compass className="h-4 w-4" /></Link></Button>
                <Button asChild size="lg" variant="outline"><Link href="/eligibility">Check Eligibility</Link></Button>
              </div>
            </div>
            <div className="rounded-2xl border border-border bg-white p-6 shadow-xl shadow-brand-900/5">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">Career assessment</span>
                <span className="text-muted-foreground">Step 5 of 5</span>
              </div>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-secondary">
                <div className="h-full w-full rounded-full bg-gradient-to-r from-brand-500 to-brand-700" />
              </div>
              <div className="mt-6 space-y-3">
                <div className="rounded-xl border border-brand-100 bg-brand-50/60 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">Top match</p>
                  <p className="font-display text-lg font-semibold">M.Sc. Artificial Intelligence</p>
                  <p className="text-sm text-muted-foreground">JKU Linz · €52k–110k starting salary</p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-muted/60 p-4 text-center">
                    <TrendingUp className="mx-auto h-5 w-5 text-emerald-600" />
                    <p className="mt-1 text-sm font-semibold">Very High</p>
                    <p className="text-xs text-muted-foreground">Job demand</p>
                  </div>
                  <div className="rounded-xl bg-muted/60 p-4 text-center">
                    <Star className="mx-auto h-5 w-5 text-amber-500" />
                    <p className="mt-1 text-sm font-semibold">94% match</p>
                    <p className="text-xs text-muted-foreground">Your profile</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* TESTIMONIALS / SUCCESS */}
      <section className="container py-16">
        <SectionHeading
          eyebrow="Student success"
          title="Real students, real offers"
          subtitle="From first inquiry to enrolment — here's what our guidance looks like in practice."
        />
        <Stagger className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((t) => (
            <Reveal key={t.name}>
              <figure className="flex h-full flex-col rounded-2xl border border-border bg-card p-6">
                <Quote className="h-7 w-7 text-brand-300" />
                <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-foreground">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-4 border-t border-border pt-4">
                  <p className="font-semibold">{t.name}</p>
                  <p className="text-xs text-brand-700">{t.from}</p>
                  <p className="text-xs text-muted-foreground">{t.program}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </Stagger>
      </section>

      {/* FAQ + LEAD CAPTURE */}
      <section className="container py-16">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <SectionHeading align="left" eyebrow="FAQ" title="Questions, answered" />
            <Accordion type="single" collapsible className="mt-6">
              {faqs.map((f, i) => (
                <AccordionItem key={i} value={`item-${i}`}>
                  <AccordionTrigger>{f.q}</AccordionTrigger>
                  <AccordionContent>{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
          <Reveal delay={1}>
            <div className="rounded-3xl border border-border bg-card p-8 shadow-xl shadow-brand-900/5">
              <Badge variant="gold">Get personalised recommendations</Badge>
              <h3 className="mt-3 font-display text-2xl font-semibold">Tell us your goals</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Share a few details and a StudyPath advisor will send you a tailored shortlist —
                free of charge.
              </p>
              <div className="mt-6">
                <LeadForm type="Get My Recommendations" compact />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
