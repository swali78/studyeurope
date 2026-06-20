"use client";

import Link from "next/link";
import { Bookmark, MapPin, Trophy, Clock, Languages, Euro, ArrowRight, BookOpen } from "lucide-react";
import { motion } from "framer-motion";
import { cn, formatCurrency } from "@/lib/utils";
import { useStore } from "@/lib/store";
import { toast } from "@/components/toaster";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { LeadDialog } from "@/components/lead-dialog";
import type { University } from "@/lib/data/universities";
import type { Course } from "@/lib/data/courses";

export function SaveButton({ saved, onClick }: { saved: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      aria-label={saved ? "Remove from saved" : "Save"}
      className={cn(
        "flex h-9 w-9 items-center justify-center rounded-full border transition-colors",
        saved ? "border-brand-200 bg-brand-50 text-brand-700" : "border-border text-muted-foreground hover:bg-muted"
      )}
    >
      <Bookmark className={cn("h-4 w-4", saved && "fill-brand-600 text-brand-600")} />
    </button>
  );
}

export function UniversityCard({ u }: { u: University }) {
  const saved = useStore((s) => s.savedUniversities.includes(u.id));
  const toggle = useStore((s) => s.toggleUniversity);
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-shadow hover:shadow-xl hover:shadow-brand-900/5"
    >
      <div className={cn("relative h-28 bg-gradient-to-br", u.accent)}>
        <div className="absolute inset-0 grain opacity-60" />
        <div className="absolute left-5 top-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/95 font-display text-lg font-bold text-brand-800 shadow-lg">
          {u.shortName.slice(0, 3).toUpperCase()}
        </div>
        <span className="absolute right-4 top-4 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-brand-800">
          {u.country}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-lg font-semibold leading-tight">{u.name}</h3>
          <SaveButton saved={saved} onClick={() => { toggle(u.id); toast(saved ? "Removed from saved" : "University saved"); }} />
        </div>
        <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
          <MapPin className="h-3.5 w-3.5" /> {u.city}, {u.country}
        </p>
        <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">{u.description}</p>
        <div className="mt-4 grid grid-cols-3 gap-2 text-center">
          <div className="rounded-xl bg-muted/60 py-2">
            <p className="flex items-center justify-center gap-1 font-display text-base font-bold text-brand-800"><Trophy className="h-3.5 w-3.5" />#{u.worldRanking}</p>
            <p className="text-[11px] text-muted-foreground">World rank</p>
          </div>
          <div className="rounded-xl bg-muted/60 py-2">
            <p className="font-display text-base font-bold text-brand-800">{u.programsCount}</p>
            <p className="text-[11px] text-muted-foreground">Programs</p>
          </div>
          <div className="rounded-xl bg-muted/60 py-2">
            <p className="font-display text-base font-bold text-brand-800">{u.tuition}</p>
            <p className="text-[11px] text-muted-foreground">Tuition</p>
          </div>
        </div>
        <div className="mt-5 flex items-center gap-2">
          <Button asChild variant="outline" className="flex-1">
            <Link href={`/universities/${u.id}`}>View Details <ArrowRight className="h-4 w-4" /></Link>
          </Button>
          <LeadDialog
            type="Get Personalized Recommendations"
            defaultCourse=""
            trigger={<Button size="icon" aria-label="Apply"><BookOpen className="h-4 w-4" /></Button>}
          />
        </div>
      </div>
    </motion.div>
  );
}

export function CourseCard({ c }: { c: Course }) {
  const saved = useStore((s) => s.savedCourses.includes(c.id));
  const toggle = useStore((s) => s.toggleCourse);
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex h-full flex-col rounded-2xl border border-border bg-card p-5 transition-shadow hover:shadow-lg hover:shadow-brand-900/5"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <Badge variant={c.degree === "Master" ? "default" : "secondary"}>{c.degree}</Badge>
          <h3 className="mt-2 font-display text-lg font-semibold leading-tight">{c.program}</h3>
          <p className="mt-1 text-sm font-medium text-brand-700">{c.university}</p>
        </div>
        <SaveButton saved={saved} onClick={() => { toggle(c.id); toast(saved ? "Removed from saved" : "Course saved to dashboard"); }} />
      </div>

      <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
        <MapPin className="h-3.5 w-3.5" /> {c.city}, {c.country}
      </p>

      <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
        <span className="flex items-center gap-2 text-muted-foreground"><Clock className="h-4 w-4 text-brand-500" /> {c.durationMonths} months</span>
        <span className="flex items-center gap-2 text-muted-foreground"><Languages className="h-4 w-4 text-brand-500" /> {c.language}</span>
        <span className="flex items-center gap-2 text-muted-foreground"><Euro className="h-4 w-4 text-brand-500" /> {c.tuitionPerYear === 0 ? "No tuition" : `${formatCurrency(c.tuitionPerYear)}/yr`}</span>
        <span className="flex items-center gap-2 text-muted-foreground"><Trophy className="h-4 w-4 text-brand-500" /> Rank #{c.ranking}</span>
      </div>

      <div className="mt-auto flex items-center gap-2 pt-5">
        <LeadDialog
          type="Apply with StudyPath"
          title={`Apply to ${c.program}`}
          description={`Get free application support for ${c.program} at ${c.university}. An advisor will guide your documents, deadlines and visa.`}
          defaultCourse={c.field}
          trigger={<Button className="flex-1">Apply Now <ArrowRight className="h-4 w-4" /></Button>}
        />
      </div>
    </motion.div>
  );
}
