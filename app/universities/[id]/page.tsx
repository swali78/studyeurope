import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, Trophy, Users, CalendarDays, GraduationCap, ArrowLeft, CheckCircle2 } from "lucide-react";
import { universities, getUniversity } from "@/lib/data/universities";
import { courses } from "@/lib/data/courses";
import { CourseCard } from "@/components/cards";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { LeadDialog } from "@/components/lead-dialog";
import { CtaBand } from "@/components/site/cta-band";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return universities.map((u) => ({ id: u.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const u = getUniversity(id);
  if (!u) return { title: "University not found" };
  return {
    title: `${u.name} — Programs, Ranking & Admissions`,
    description: `${u.name} in ${u.city}, ${u.country}. World rank #${u.worldRanking}, ${u.programsCount} programs. ${u.description}`,
  };
}

export default async function UniversityDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const u = getUniversity(id);
  if (!u) notFound();

  const uniCourses = courses.filter((c) => c.universityId === u.id);

  const facts = [
    { icon: Trophy, label: "World ranking", value: `#${u.worldRanking}` },
    { icon: GraduationCap, label: "Programs", value: `${u.programsCount}+` },
    { icon: Users, label: "Students", value: u.students.toLocaleString() },
    { icon: CalendarDays, label: "Founded", value: `${u.founded}` },
  ];

  return (
    <>
      <section className={cn("relative overflow-hidden bg-gradient-to-br text-white", u.accent)}>
        <div className="absolute inset-0 grain opacity-50" />
        <div className="container relative py-16">
          <Link href="/universities" className="inline-flex items-center gap-2 text-sm text-white/80 hover:text-white">
            <ArrowLeft className="h-4 w-4" /> All universities
          </Link>
          <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <Badge className="bg-white/20 text-white">{u.type} · {u.country}</Badge>
              <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">{u.name}</h1>
              <p className="mt-2 flex items-center gap-2 text-white/85"><MapPin className="h-4 w-4" /> {u.city}, {u.country}</p>
              <p className="mt-4 max-w-xl text-white/90">{u.description}</p>
            </div>
            <LeadDialog
              type="Get Personalized Recommendations"
              title={`Apply to ${u.shortName}`}
              description={`Get free guidance on programs, deadlines and admission requirements at ${u.name}.`}
              trigger={<Button size="lg" className="bg-white text-brand-800 hover:bg-brand-50">Get Admission Support</Button>}
            />
          </div>
        </div>
      </section>

      <section className="container -mt-8">
        <div className="grid grid-cols-2 gap-4 rounded-2xl border border-border bg-white p-6 shadow-xl shadow-brand-900/5 sm:grid-cols-4">
          {facts.map((f) => (
            <div key={f.label} className="text-center">
              <f.icon className="mx-auto h-6 w-6 text-brand-600" />
              <p className="mt-2 font-display text-2xl font-bold">{f.value}</p>
              <p className="text-xs text-muted-foreground">{f.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container py-12">
        <div className="grid gap-3 sm:grid-cols-3">
          {u.highlights.map((h) => (
            <div key={h} className="flex items-center gap-3 rounded-xl border border-border bg-card p-4">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
              <span className="text-sm font-medium">{h}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="container pb-12">
        <h2 className="font-display text-2xl font-semibold">Available programs ({uniCourses.length})</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {uniCourses.map((c) => <CourseCard key={c.id} c={c} />)}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
