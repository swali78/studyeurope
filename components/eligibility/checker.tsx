"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2, AlertTriangle, XCircle, ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { LeadDialog } from "@/components/lead-dialog";
import { cn, formatCurrency } from "@/lib/utils";
import { courses } from "@/lib/data/courses";
import { universities } from "@/lib/data/universities";

type Form = { country: string; qualification: string; gpa: string; ielts: string; budget: string };

const init: Form = { country: "Germany", qualification: "Bachelor's degree", gpa: "", ielts: "", budget: "15000" };

type Tier = "strong" | "moderate" | "low";

function evaluate(f: Form) {
  const gpa = parseFloat(f.gpa) || 0; // expect on 4.0 scale or %
  const gpaPct = gpa > 4 ? gpa : (gpa / 4) * 100; // normalise
  const ielts = parseFloat(f.ielts) || 0;
  const budget = parseInt(f.budget) || 0;

  let score = 0;
  if (gpaPct >= 80) score += 40; else if (gpaPct >= 65) score += 28; else if (gpaPct >= 50) score += 16;
  if (ielts >= 6.5) score += 35; else if (ielts >= 6.0) score += 25; else if (ielts >= 5.5) score += 12;
  if (budget >= 12000) score += 25; else if (budget >= 8000) score += 18; else score += 8;

  const tier: Tier = score >= 75 ? "strong" : score >= 50 ? "moderate" : "low";
  return { score, tier, gpaPct, ielts, budget };
}

export function EligibilityChecker() {
  const [form, setForm] = React.useState<Form>(init);
  const [result, setResult] = React.useState<ReturnType<typeof evaluate> | null>(null);
  const set = <K extends keyof Form>(k: K, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setResult(evaluate(form));
    setTimeout(() => document.getElementById("result")?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
  };

  const wantMaster = form.qualification.includes("Bachelor") || form.qualification.includes("Master");
  const degree = wantMaster ? "Master" : "Bachelor";
  const suggestedCourses = courses.filter((c) => c.country === form.country && c.degree === degree).slice(0, 4);
  const suggestedUnis = universities.filter((u) => u.country === form.country).slice(0, 4);

  const livingPerYear = form.country === "Germany" ? 11200 : 12000;
  const tuition = form.country === "Germany" ? 350 : 1452;
  const blocked = form.country === "Germany" ? 11904 : 0;

  const tierMeta: Record<Tier, { label: string; icon: typeof CheckCircle2; color: string; bg: string; text: string }> = {
    strong: { label: "Strong candidate", icon: CheckCircle2, color: "text-emerald-600", bg: "bg-emerald-50 border-emerald-200", text: "Your profile is competitive. With a polished application you have excellent odds at public universities." },
    moderate: { label: "Eligible with prep", icon: AlertTriangle, color: "text-amber-600", bg: "bg-amber-50 border-amber-200", text: "You're eligible for several programs. Strengthening your language score or essays will widen your options." },
    low: { label: "Needs strengthening", icon: XCircle, color: "text-rose-600", bg: "bg-rose-50 border-rose-200", text: "A few gaps to close first — but with the right plan and foundation options, your goal is reachable." },
  };

  return (
    <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[420px_1fr]">
      <form onSubmit={submit} className="h-fit rounded-2xl border border-border bg-card p-6 lg:sticky lg:top-24">
        <h2 className="font-display text-xl font-semibold">Your details</h2>
        <p className="text-sm text-muted-foreground">All fields help us assess your eligibility.</p>
        <div className="mt-5 space-y-4">
          <div className="space-y-1.5">
            <Label>Destination country</Label>
            <Select value={form.country} onValueChange={(v) => set("country", v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="Germany">Germany</SelectItem>
                <SelectItem value="Austria">Austria</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label>Current qualification</Label>
            <Select value={form.qualification} onValueChange={(v) => set("qualification", v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="High school diploma">High school diploma</SelectItem>
                <SelectItem value="Bachelor's degree">Bachelor&apos;s degree</SelectItem>
                <SelectItem value="Master's degree">Master&apos;s degree</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="gpa">GPA (4.0) or Percentage</Label>
            <Input id="gpa" required placeholder="e.g. 3.4 or 78" value={form.gpa} onChange={(e) => set("gpa", e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="ielts">IELTS score</Label>
            <Input id="ielts" required placeholder="e.g. 6.5" value={form.ielts} onChange={(e) => set("ielts", e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="budget">Yearly budget (EUR)</Label>
            <Input id="budget" required type="number" placeholder="15000" value={form.budget} onChange={(e) => set("budget", e.target.value)} />
          </div>
          <Button type="submit" size="lg" className="w-full">Check My Eligibility</Button>
        </div>
      </form>

      <div id="result">
        {!result ? (
          <div className="flex h-full min-h-[400px] flex-col items-center justify-center rounded-2xl border border-dashed border-border p-10 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-50">
              <Sparkles className="h-8 w-8 text-brand-600" />
            </div>
            <h3 className="mt-4 font-display text-xl font-semibold">Your instant eligibility report</h3>
            <p className="mt-2 max-w-sm text-sm text-muted-foreground">
              Fill in your details and we&apos;ll show your status, matching universities, programs, estimated costs and next steps.
            </p>
          </div>
        ) : (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            {(() => {
              const meta = tierMeta[result.tier];
              return (
                <div className={cn("rounded-2xl border-2 p-6", meta.bg)}>
                  <div className="flex items-center gap-3">
                    <meta.icon className={cn("h-8 w-8", meta.color)} />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Eligibility status</p>
                      <h3 className="font-display text-2xl font-semibold">{meta.label}</h3>
                    </div>
                    <div className="ml-auto text-right">
                      <p className="font-display text-3xl font-bold">{result.score}</p>
                      <p className="text-xs text-muted-foreground">/ 100</p>
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-foreground/80">{meta.text}</p>
                </div>
              );
            })()}

            {/* estimated costs */}
            <div className="rounded-2xl border border-border bg-card p-6">
              <h3 className="font-display text-lg font-semibold">Estimated annual costs — {form.country}</h3>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                <Cost label="Tuition / semester fee" value={tuition} />
                <Cost label="Living costs" value={livingPerYear} />
                {blocked > 0 && <Cost label="Blocked account (proof)" value={blocked} />}
              </div>
              <p className="mt-3 text-xs text-muted-foreground">
                Public universities charge little to no tuition — your main cost is living expenses.
              </p>
            </div>

            {/* recommended programs */}
            <div className="rounded-2xl border border-border bg-card p-6">
              <h3 className="font-display text-lg font-semibold">Recommended programs ({degree})</h3>
              <div className="mt-4 space-y-2">
                {suggestedCourses.map((c) => (
                  <div key={c.id} className="flex items-center justify-between rounded-xl bg-muted/50 px-4 py-3">
                    <div>
                      <p className="text-sm font-semibold">{c.program}</p>
                      <p className="text-xs text-muted-foreground">{c.university}</p>
                    </div>
                    <Badge variant="secondary">{c.tuitionPerYear === 0 ? "Free" : formatCurrency(c.tuitionPerYear)}</Badge>
                  </div>
                ))}
              </div>
            </div>

            {/* suggested universities */}
            <div className="rounded-2xl border border-border bg-card p-6">
              <h3 className="font-display text-lg font-semibold">Suggested universities</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {suggestedUnis.map((u) => (
                  <Link key={u.id} href={`/universities/${u.id}`} className="rounded-xl border border-border px-3 py-2 text-sm font-medium hover:border-brand-300 hover:bg-brand-50">
                    {u.shortName} · #{u.worldRanking}
                  </Link>
                ))}
              </div>
            </div>

            {/* next steps */}
            <div className="rounded-2xl border border-border bg-card p-6">
              <h3 className="font-display text-lg font-semibold">Your next steps</h3>
              <ol className="mt-4 space-y-3">
                {["Shortlist 3–5 programs from your matches", `Reach IELTS 6.5 / TestDaF for ${form.country}`, "Prepare transcripts, CV & motivation letter", "Book a free consultation to finalise your plan"].map((s, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-600 text-xs font-bold text-white">{i + 1}</span>
                    {s}
                  </li>
                ))}
              </ol>
              <LeadDialog
                type="Book Free Consultation"
                title="Lock in your plan"
                description={`Get free expert help applying to ${form.country}'s public universities based on your eligibility.`}
                trigger={<Button className="mt-5 w-full" size="lg">Book Free Consultation <ArrowRight className="h-4 w-4" /></Button>}
              />
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

function Cost({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-xl bg-muted/50 p-4">
      <p className="font-display text-xl font-bold">{formatCurrency(value)}</p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  );
}
