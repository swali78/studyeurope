"use client";

import { motion } from "framer-motion";
import { comparison } from "@/lib/data/content";
import { cn } from "@/lib/utils";

function Bar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div>
      <div className="mb-1 flex justify-between text-xs font-medium">
        <span>{label}</span>
        <span className="text-muted-foreground">{value}/100</span>
      </div>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-secondary">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${value}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className={cn("h-full rounded-full", color)}
        />
      </div>
    </div>
  );
}

export function Comparison() {
  return (
    <div className="space-y-10">
      {/* headline cards */}
      <div className="grid gap-6 md:grid-cols-2">
        {[
          { flag: "🇩🇪", name: "Germany", tag: "Tuition-free · 18-month work visa", accent: "from-brand-700 to-brand-950", score: Math.round(comparison.reduce((a, c) => a + c.germanyScore, 0) / comparison.length) },
          { flag: "🇦🇹", name: "Austria", tag: "Low fees · World's most liveable city", accent: "from-rose-800 to-rose-950", score: Math.round(comparison.reduce((a, c) => a + c.austriaScore, 0) / comparison.length) },
        ].map((c) => (
          <div key={c.name} className={cn("grain relative overflow-hidden rounded-3xl bg-gradient-to-br p-8 text-white", c.accent)}>
            <div className="flex items-center justify-between">
              <div>
                <span className="text-4xl">{c.flag}</span>
                <h3 className="mt-2 font-display text-3xl font-semibold">{c.name}</h3>
                <p className="text-sm text-white/85">{c.tag}</p>
              </div>
              <div className="text-right">
                <p className="font-display text-5xl font-bold">{c.score}</p>
                <p className="text-xs text-white/75">overall score</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* comparison table / bars */}
      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        {comparison.map((row, i) => (
          <div key={row.category} className={cn("grid gap-6 p-6 md:grid-cols-[200px_1fr_1fr]", i !== 0 && "border-t border-border")}>
            <div className="font-display text-lg font-semibold">{row.category}</div>
            <div className="space-y-2">
              <p className="text-sm font-medium text-brand-700">🇩🇪 {row.germany}</p>
              <Bar label="Germany" value={row.germanyScore} color="bg-gradient-to-r from-brand-500 to-brand-700" />
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium text-gold-700">🇦🇹 {row.austria}</p>
              <Bar label="Austria" value={row.austriaScore} color="bg-gradient-to-r from-gold-400 to-gold-600" />
            </div>
          </div>
        ))}
      </div>

      <p className="text-center text-xs text-muted-foreground">
        Scores are indicative composites for guidance. Figures based on public data and typical international-student scenarios.
      </p>
    </div>
  );
}
