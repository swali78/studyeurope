"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useStore, type Lead } from "@/lib/store";

const fields = [
  "Computer Science",
  "Business Administration",
  "Data Science",
  "Artificial Intelligence",
  "Mechanical Engineering",
  "Civil Engineering",
  "Medicine",
  "Nursing",
  "Finance",
  "Psychology",
  "Still deciding",
];

export function LeadForm({
  type = "Book Free Consultation",
  defaultCourse,
  onSuccess,
  compact = false,
}: {
  type?: string;
  defaultCourse?: string;
  onSuccess?: () => void;
  compact?: boolean;
}) {
  const addLead = useStore((s) => s.addLead);
  const [submitted, setSubmitted] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [form, setForm] = React.useState({
    name: "",
    email: "",
    phone: "",
    country: "",
    course: defaultCourse || "",
    destination: "Germany",
  });
  // Honeypot — real users never see or fill this.
  const [company, setCompany] = React.useState("");

  const update = (k: keyof typeof form, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const lead: Lead = {
      id: `lead-${Date.now()}`,
      ...form,
      type,
      createdAt: new Date().toISOString(),
    };

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, type, company }),
      });
      const data = await res.json().catch(() => ({ ok: false }));

      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Something went wrong. Please try again.");
      }

      addLead(lead); // keep local dashboard in sync
      setSubmitted(true);
      onSuccess?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center gap-4 py-6 text-center"
      >
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50">
          <CheckCircle2 className="h-9 w-9 text-emerald-600" />
        </div>
        <div>
          <h3 className="font-display text-2xl font-semibold">You&apos;re all set, {form.name.split(" ")[0] || "there"}!</h3>
          <p className="mt-2 text-muted-foreground">
            A StudyPath advisor will reach out within 24 hours to {type.toLowerCase()}. Check your
            inbox at <span className="font-medium text-foreground">{form.email}</span>.
          </p>
        </div>
        <div className="mt-2 flex items-center gap-2 rounded-full bg-brand-50 px-4 py-2 text-sm font-medium text-brand-700">
          <Sparkles className="h-4 w-4" /> Application priority: Fast-track
        </div>
      </motion.div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className={compact ? "space-y-4" : "grid gap-4 sm:grid-cols-2"}>
        <div className="space-y-1.5">
          <Label htmlFor="name">Full name</Label>
          <Input id="name" required placeholder="Priya Sharma" value={form.name} onChange={(e) => update("name", e.target.value)} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" required placeholder="you@email.com" value={form.email} onChange={(e) => update("email", e.target.value)} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="phone">Phone number</Label>
          <Input id="phone" required placeholder="+91 90000 00000" value={form.phone} onChange={(e) => update("phone", e.target.value)} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="country">Your country</Label>
          <Input id="country" required placeholder="India" value={form.country} onChange={(e) => update("country", e.target.value)} />
        </div>
        <div className="space-y-1.5">
          <Label>Interested course</Label>
          <Select value={form.course} onValueChange={(v) => update("course", v)}>
            <SelectTrigger>
              <SelectValue placeholder="Select a field" />
            </SelectTrigger>
            <SelectContent>
              {fields.map((f) => (
                <SelectItem key={f} value={f}>{f}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label>Study destination</Label>
          <Select value={form.destination} onValueChange={(v) => update("destination", v)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Germany">Germany</SelectItem>
              <SelectItem value="Austria">Austria</SelectItem>
              <SelectItem value="Either">Either / Not sure</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Honeypot — hidden from users, catches bots */}
      <div className="absolute -left-[9999px]" aria-hidden>
        <label htmlFor="company">Company</label>
        <input
          id="company"
          name="company"
          tabIndex={-1}
          autoComplete="off"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />
      </div>

      {error && (
        <p className="rounded-lg bg-destructive/10 px-3 py-2 text-center text-sm font-medium text-destructive">
          {error}
        </p>
      )}

      <Button type="submit" size="lg" className="w-full" disabled={loading}>
        {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : type}
      </Button>
      <p className="text-center text-xs text-muted-foreground">
        Free for students · No spam · Your data stays private
      </p>
    </form>
  );
}
