"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { GraduationCap, Languages, Sparkles, BadgeCheck } from "lucide-react";

type Stat = {
  /** Numeric target used to drive the count-up animation */
  to: number;
  /** Text shown before the number (e.g. "€") */
  prefix?: string;
  /** Text shown after the number (e.g. "+", "%", "k") */
  suffix?: string;
  label: string;
  sub: string;
};

const STATS: Stat[] = [
  { to: 12400, suffix: "+", label: "Students guided", sub: "since 2019" },
  { to: 180, suffix: "+", label: "Partner universities", sub: "across DACH" },
  { to: 96, suffix: "%", label: "Visa success rate", sub: "with our prep" },
  { to: 38, prefix: "€", suffix: "k", label: "Avg. tuition saved", sub: "vs. UK/US" },
];

const BENEFITS = [
  { icon: GraduationCap, label: "Tuition-free public universities" },
  { icon: Languages, label: "English-taught programs" },
  { icon: Sparkles, label: "Personalised guidance" },
];

function Counter({ stat, start }: { stat: Stat; start: boolean }) {
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { duration: 1600, bounce: 0 });
  const rounded = useTransform(spring, (v) =>
    Math.round(v).toLocaleString("en-US")
  );
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    if (start) mv.set(stat.to);
  }, [start, stat.to, mv]);

  useEffect(() => rounded.on("change", setDisplay), [rounded]);

  return (
    <span className="tabular-nums">
      {stat.prefix}
      {display}
      {stat.suffix}
    </span>
  );
}

export function StatsBand() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <div ref={ref} className="mx-auto mt-16 max-w-5xl">
      {/* Stat cards */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {STATS.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="group relative overflow-hidden rounded-2xl border border-border bg-white/70 p-5 text-center shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-gold-300 hover:shadow-lg hover:shadow-brand-900/5"
          >
            <span className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-gold-400/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <p className="font-display text-3xl font-bold tracking-tight text-brand-700 sm:text-4xl">
              <Counter stat={s} start={inView} />
            </p>
            <p className="mt-1.5 text-sm font-semibold text-foreground">{s.label}</p>
            <p className="text-xs text-muted-foreground">{s.sub}</p>
          </motion.div>
        ))}
      </div>

      {/* Benefit pills */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="mt-6 flex flex-wrap items-center justify-center gap-3"
      >
        {BENEFITS.map((b) => (
          <span
            key={b.label}
            className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-white/80 px-4 py-2 text-sm font-medium text-brand-800 shadow-sm backdrop-blur transition-colors hover:border-gold-300 hover:text-brand-900"
          >
            <BadgeCheck className="h-4 w-4 text-gold-600" />
            {b.label}
            <b.icon className="h-4 w-4 text-brand-400" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}
