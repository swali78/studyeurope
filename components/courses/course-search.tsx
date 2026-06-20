"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { courses, fields } from "@/lib/data/courses";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CourseCard } from "@/components/cards";
import { cn } from "@/lib/utils";

const ALL = "all";

type Filters = {
  country: string;
  degree: string;
  field: string;
  language: string;
  maxTuition: number;
  maxDuration: number;
};

const initial: Filters = {
  country: ALL,
  degree: ALL,
  field: ALL,
  language: ALL,
  maxTuition: 3000,
  maxDuration: 72,
};

function FilterSelect({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: string[] }) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{label}</label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger><SelectValue /></SelectTrigger>
        <SelectContent>
          <SelectItem value={ALL}>All</SelectItem>
          {options.map((o) => <SelectItem key={o} value={o}>{o}</SelectItem>)}
        </SelectContent>
      </Select>
    </div>
  );
}

export function CourseSearch() {
  const params = useSearchParams();
  const [q, setQ] = React.useState(params.get("q") ?? "");
  const [filters, setFilters] = React.useState<Filters>(initial);
  const [showMobile, setShowMobile] = React.useState(false);

  const set = <K extends keyof Filters>(k: K, v: Filters[K]) => setFilters((f) => ({ ...f, [k]: v }));

  const results = React.useMemo(() => {
    const term = q.trim().toLowerCase();
    return courses.filter((c) => {
      if (term && !`${c.program} ${c.field} ${c.university} ${c.city}`.toLowerCase().includes(term)) return false;
      if (filters.country !== ALL && c.country !== filters.country) return false;
      if (filters.degree !== ALL && c.degree !== filters.degree) return false;
      if (filters.field !== ALL && c.field !== filters.field) return false;
      if (filters.language !== ALL && c.language !== filters.language) return false;
      if (c.tuitionPerYear > filters.maxTuition) return false;
      if (c.durationMonths > filters.maxDuration) return false;
      return true;
    });
  }, [q, filters]);

  const activeCount =
    (filters.country !== ALL ? 1 : 0) +
    (filters.degree !== ALL ? 1 : 0) +
    (filters.field !== ALL ? 1 : 0) +
    (filters.language !== ALL ? 1 : 0) +
    (filters.maxTuition < 3000 ? 1 : 0) +
    (filters.maxDuration < 72 ? 1 : 0);

  const FilterPanel = (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-lg font-semibold">Filters</h3>
        {activeCount > 0 && (
          <button onClick={() => setFilters(initial)} className="text-xs font-medium text-brand-600 hover:underline">
            Clear all
          </button>
        )}
      </div>
      <FilterSelect label="Country" value={filters.country} onChange={(v) => set("country", v)} options={["Germany", "Austria"]} />
      <FilterSelect label="Degree Level" value={filters.degree} onChange={(v) => set("degree", v)} options={["Bachelor", "Master"]} />
      <FilterSelect label="Field of Study" value={filters.field} onChange={(v) => set("field", v)} options={[...fields]} />
      <FilterSelect label="Language" value={filters.language} onChange={(v) => set("language", v)} options={["English", "German", "English/German"]} />
      <div className="space-y-2">
        <label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Max tuition / year: {filters.maxTuition === 3000 ? "Any" : `€${filters.maxTuition}`}
        </label>
        <Slider min={0} max={3000} step={250} value={[filters.maxTuition]} onValueChange={([v]) => set("maxTuition", v)} />
      </div>
      <div className="space-y-2">
        <label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Max duration: {filters.maxDuration === 72 ? "Any" : `${filters.maxDuration} months`}
        </label>
        <Slider min={12} max={72} step={12} value={[filters.maxDuration]} onValueChange={([v]) => set("maxDuration", v)} />
      </div>
    </div>
  );

  return (
    <div className="container py-10">
      {/* search bar */}
      <div className="flex items-center gap-2 rounded-2xl border border-border bg-white p-2 shadow-sm">
        <div className="flex flex-1 items-center gap-2 pl-3">
          <Search className="h-5 w-5 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search programs, universities or cities…"
            className="h-10 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
          {q && <button onClick={() => setQ("")}><X className="h-4 w-4 text-muted-foreground" /></button>}
        </div>
        <Button variant="outline" className="lg:hidden" onClick={() => setShowMobile(true)}>
          <SlidersHorizontal className="h-4 w-4" /> Filters {activeCount > 0 && <Badge variant="default">{activeCount}</Badge>}
        </Button>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[280px_1fr]">
        {/* desktop sidebar */}
        <aside className="hidden h-fit rounded-2xl border border-border bg-card p-6 lg:block">{FilterPanel}</aside>

        <div>
          <div className="mb-5 flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">{results.length}</span> programs found
            </p>
          </div>
          {results.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border p-16 text-center">
              <p className="font-display text-xl font-semibold">No programs match your filters</p>
              <p className="mt-2 text-sm text-muted-foreground">Try widening your tuition or language filters.</p>
              <Button className="mt-4" variant="outline" onClick={() => { setFilters(initial); setQ(""); }}>Reset search</Button>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((c) => <CourseCard key={c.id} c={c} />)}
            </div>
          )}
        </div>
      </div>

      {/* mobile filter drawer */}
      <AnimatePresence>
        {showMobile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-brand-950/40 backdrop-blur-sm lg:hidden"
            onClick={() => setShowMobile(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="absolute right-0 top-0 h-full w-[85%] max-w-sm overflow-y-auto bg-white p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-4 flex justify-end">
                <button onClick={() => setShowMobile(false)}><X className="h-5 w-5" /></button>
              </div>
              {FilterPanel}
              <Button className="mt-6 w-full" onClick={() => setShowMobile(false)}>Show {results.length} programs</Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
