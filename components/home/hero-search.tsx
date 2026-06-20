"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";

const suggestions = ["Computer Science", "Data Science", "Artificial Intelligence", "Business", "Medicine"];

export function HeroSearch() {
  const router = useRouter();
  const [q, setQ] = React.useState("");

  const go = (term?: string) => {
    const query = term ?? q;
    router.push(query ? `/courses?q=${encodeURIComponent(query)}` : "/courses");
  };

  return (
    <div className="mx-auto w-full max-w-xl">
      <form
        onSubmit={(e) => { e.preventDefault(); go(); }}
        className="flex items-center gap-2 rounded-2xl border border-border bg-white p-2 shadow-xl shadow-brand-900/5"
      >
        <div className="flex flex-1 items-center gap-2 pl-3">
          <Search className="h-5 w-5 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search 50+ programs, e.g. Data Science…"
            className="h-11 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
        </div>
        <Button type="submit" size="lg">Search Courses</Button>
      </form>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
        <span className="text-xs text-muted-foreground">Popular:</span>
        {suggestions.map((s) => (
          <button
            key={s}
            onClick={() => go(s)}
            className="rounded-full border border-border bg-white px-3 py-1 text-xs font-medium text-muted-foreground transition-colors hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
