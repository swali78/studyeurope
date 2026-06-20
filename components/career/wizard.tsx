"use client";

import * as React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, RefreshCw, Sparkles, TrendingUp, Trophy, GraduationCap, Briefcase, Euro } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { LeadDialog } from "@/components/lead-dialog";
import { cn, formatCurrency } from "@/lib/utils";
import { courses } from "@/lib/data/courses";
import { universities } from "@/lib/data/universities";
import { careerPaths, interestToField } from "@/lib/data/content";
import { useStore } from "@/lib/store";

type Step = {
  key: string;
  question: string;
  hint: string;
  multi?: boolean;
  options: string[];
};

const steps: Step[] = [
  { key: "interests", question: "What subjects do you enjoy?", hint: "Select all that apply", multi: true, options: interestToField.map((i) => i.interest) },
  { key: "qualification", question: "What's your current qualification?", hint: "Your highest completed level", options: ["High school diploma", "Bachelor's degree", "Master's degree", "Diploma / Vocational"] },
  { key: "country", question: "Preferred study destination?", hint: "Where would you like to study?", options: ["Germany", "Austria", "Either is fine"] },
  { key: "budget", question: "What's your yearly budget?", hint: "Tuition + living, approximate", options: ["Under €10,000", "€10,000–€15,000", "€15,000–€25,000", "Flexible"] },
  { key: "industry", question: "Which industry excites you most?", hint: "Pick your dream sector", options: ["Tech & Software", "Engineering & Manufacturing", "Healthcare", "Business & Finance", "Research & Academia"] },
];

const industryToField: Record<string, string[]> = {
  "Tech & Software": ["Computer Science", "Artificial Intelligence", "Data Science"],
  "Engineering & Manufacturing": ["Mechanical Engineering", "Civil Engineering"],
  Healthcare: ["Medicine", "Nursing", "Psychology"],
  "Business & Finance": ["Business Administration", "Finance"],
  "Research & Academia": ["Artificial Intelligence", "Data Science", "Medicine"],
};

export function CareerWizard() {
  const [step, setStep] = React.useState(0);
  const [answers, setAnswers] = React.useState<Record<string, string[]>>({});
  const [done, setDone] = React.useState(false);
  const addAssessment = useStore((s) => s.addAssessment);

  const current = steps[step];
  const selected = answers[current?.key] ?? [];
  const progress = done ? 100 : Math.round((step / steps.length) * 100);

  const pick = (opt: string) => {
    setAnswers((a) => {
      const cur = a[current.key] ?? [];
      if (current.multi) {
        return { ...a, [current.key]: cur.includes(opt) ? cur.filter((o) => o !== opt) : [...cur, opt] };
      }
      return { ...a, [current.key]: [opt] };
    });
  };

  const next = () => {
    if (step < steps.length - 1) setStep((s) => s + 1);
    else finish();
  };

  const finish = () => {
    const interests = answers.interests ?? [];
    const industry = answers.industry?.[0];
    const fieldScore: Record<string, number> = {};
    interests.forEach((i) => interestToField.find((m) => m.interest === i)?.fields.forEach((f) => (fieldScore[f] = (fieldScore[f] ?? 0) + 2)));
    if (industry) industryToField[industry]?.forEach((f) => (fieldScore[f] = (fieldScore[f] ?? 0) + 3));
    const ranked = Object.entries(fieldScore).sort((a, b) => b[1] - a[1]).map(([f]) => f);
    const topFields = ranked.length ? ranked.slice(0, 3) : ["Computer Science", "Data Science"];

    addAssessment({
      id: `a-${Date.now()}`,
      fields: topFields,
      country: answers.country?.[0] ?? "Either",
      qualification: answers.qualification?.[0] ?? "",
      budget: answers.budget?.[0] ?? "",
      industry: industry ?? "",
      createdAt: new Date().toISOString(),
    });
    setDone(true);
  };

  const reset = () => { setStep(0); setAnswers({}); setDone(false); };

  if (done) return <Results answers={answers} onReset={reset} />;

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-8">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="font-medium">Step {step + 1} of {steps.length}</span>
          <span className="text-muted-foreground">{progress}% complete</span>
        </div>
        <Progress value={progress} />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.key}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">{current.question}</h2>
          <p className="mt-1 text-muted-foreground">{current.hint}</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {current.options.map((opt) => {
              const active = selected.includes(opt);
              return (
                <button
                  key={opt}
                  onClick={() => pick(opt)}
                  className={cn(
                    "flex items-center justify-between rounded-2xl border-2 p-4 text-left text-sm font-medium transition-all",
                    active ? "border-brand-600 bg-brand-50 text-brand-800 shadow-sm" : "border-border bg-card hover:border-brand-300 hover:bg-muted/50"
                  )}
                >
                  {opt}
                  <span className={cn("flex h-5 w-5 items-center justify-center rounded-full border-2", active ? "border-brand-600 bg-brand-600" : "border-border")}>
                    {active && <span className="h-2 w-2 rounded-full bg-white" />}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="mt-8 flex items-center justify-between">
        <Button variant="ghost" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>
          <ArrowLeft className="h-4 w-4" /> Back
        </Button>
        <Button onClick={next} disabled={selected.length === 0}>
          {step === steps.length - 1 ? "See my results" : "Continue"} <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

function Results({ answers, onReset }: { answers: Record<string, string[]>; onReset: () => void }) {
  const interests = answers.interests ?? [];
  const industry = answers.industry?.[0];
  const country = answers.country?.[0] ?? "Either is fine";

  const fieldScore: Record<string, number> = {};
  interests.forEach((i) => interestToField.find((m) => m.interest === i)?.fields.forEach((f) => (fieldScore[f] = (fieldScore[f] ?? 0) + 2)));
  if (industry) industryToField[industry]?.forEach((f) => (fieldScore[f] = (fieldScore[f] ?? 0) + 3));
  const ranked = Object.entries(fieldScore).sort((a, b) => b[1] - a[1]).map(([f]) => f);
  const topFields = (ranked.length ? ranked : ["Computer Science", "Data Science"]).slice(0, 3);
  const primary = topFields[0];

  const matchCourses = courses
    .filter((c) => topFields.includes(c.field) && (country.startsWith("Either") || c.country === country))
    .slice(0, 4);
  const matchUnis = universities
    .filter((u) => (country.startsWith("Either") || u.country === country))
    .filter((u) => matchCourses.some((c) => c.universityId === u.id))
    .slice(0, 3);
  const path = careerPaths[primary];

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-4xl">
      <div className="text-center">
        <Badge><Sparkles className="mr-1 h-3 w-3" /> Your results are ready</Badge>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Your top match: <span className="text-brand-700">{primary}</span>
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-muted-foreground">
          Based on your interests and goals, here&apos;s a personalised path into a high-demand field.
        </p>
      </div>

      {/* career snapshot */}
      {path && (
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-border bg-card p-5">
            <Euro className="h-5 w-5 text-brand-600" />
            <p className="mt-2 font-display text-2xl font-bold">{formatCurrency(path.salaryMin)}–{formatCurrency(path.salaryMax)}</p>
            <p className="text-xs text-muted-foreground">Average starting salary range</p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-5">
            <TrendingUp className="h-5 w-5 text-emerald-600" />
            <p className="mt-2 font-display text-2xl font-bold">{path.demand}</p>
            <p className="text-xs text-muted-foreground">Job market demand</p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-5">
            <Trophy className="h-5 w-5 text-amber-500" />
            <p className="mt-2 font-display text-2xl font-bold">{90 + Math.min(8, topFields.length * 2)}%</p>
            <p className="text-xs text-muted-foreground">Profile match score</p>
          </div>
        </div>
      )}

      {/* career opportunities + study path */}
      {path && (
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card p-6">
            <h3 className="flex items-center gap-2 font-display text-lg font-semibold"><Briefcase className="h-5 w-5 text-brand-600" /> Career opportunities</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {path.roles.map((r) => <Badge key={r} variant="secondary">{r}</Badge>)}
            </div>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6">
            <h3 className="flex items-center gap-2 font-display text-lg font-semibold"><GraduationCap className="h-5 w-5 text-brand-600" /> Suggested study path</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{path.studyPath}</p>
          </div>
        </div>
      )}

      {/* recommended courses */}
      <h3 className="mt-10 font-display text-xl font-semibold">Recommended courses</h3>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {matchCourses.map((c) => (
          <div key={c.id} className="flex items-center justify-between rounded-2xl border border-border bg-card p-4">
            <div>
              <p className="font-semibold">{c.program}</p>
              <p className="text-sm text-muted-foreground">{c.university} · {c.country}</p>
            </div>
            <Badge variant={c.degree === "Master" ? "default" : "secondary"}>{c.degree}</Badge>
          </div>
        ))}
      </div>

      {/* recommended universities */}
      <h3 className="mt-8 font-display text-xl font-semibold">Recommended universities</h3>
      <div className="mt-4 flex flex-wrap gap-3">
        {matchUnis.map((u) => (
          <Link key={u.id} href={`/universities/${u.id}`} className="rounded-xl border border-border bg-card px-4 py-3 text-sm font-medium transition-colors hover:border-brand-300 hover:bg-brand-50">
            {u.name} <span className="text-muted-foreground">· #{u.worldRanking}</span>
          </Link>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-border bg-brand-50/60 p-8 text-center">
        <div className="w-full">
          <h3 className="font-display text-xl font-semibold">Turn this plan into reality</h3>
          <p className="mt-1 text-sm text-muted-foreground">Get free, expert help applying to these programs.</p>
        </div>
        <LeadDialog
          type="Get Personalized Recommendations"
          title="Get your personalised plan"
          defaultCourse={primary}
          trigger={<Button size="lg">Get Personalized Recommendations <ArrowRight className="h-4 w-4" /></Button>}
        />
        <Button size="lg" variant="outline" onClick={onReset}><RefreshCw className="h-4 w-4" /> Retake quiz</Button>
      </div>
    </motion.div>
  );
}
