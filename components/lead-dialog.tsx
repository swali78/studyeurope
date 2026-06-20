"use client";

import * as React from "react";
import { GraduationCap, BadgeCheck, Clock, ShieldCheck } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import { LeadForm } from "@/components/lead-form";

const proof = [
  { icon: BadgeCheck, text: "180+ partner universities across Germany & Austria" },
  { icon: Clock, text: "An advisor replies within 24 hours" },
  { icon: ShieldCheck, text: "Free for students — no spam, ever" },
];

export function LeadDialog({
  trigger,
  type = "Book Free Consultation",
  title = "Book your free consultation",
  description = "Tell us about your goals and an advisor will craft a personalised study plan — at no cost.",
  defaultCourse,
}: {
  trigger: React.ReactNode;
  type?: string;
  title?: string;
  description?: string;
  defaultCourse?: string;
}) {
  const [open, setOpen] = React.useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="max-w-3xl overflow-hidden border-brand-900/10 p-0 sm:p-0">
        <div className="grid md:grid-cols-[0.82fr_1fr]">
          {/* Brand rail */}
          <div className="relative flex flex-col justify-between gap-8 overflow-hidden bg-brand-950 p-6 text-white sm:p-8">
            <div
              className="pointer-events-none absolute inset-0 opacity-70"
              style={{
                background:
                  "radial-gradient(60% 50% at 15% 0%, rgba(194,139,43,0.18), transparent 60%), radial-gradient(70% 60% at 100% 100%, rgba(71,95,149,0.35), transparent 60%)",
              }}
            />
            <div className="relative">
              <span className="inline-flex items-center gap-2 text-sm font-semibold tracking-tight">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/10 ring-1 ring-white/15">
                  <GraduationCap className="h-4 w-4 text-gold-300" />
                </span>
                StudyPath <span className="text-gold-300">Europe</span>
              </span>
              <DialogHeader>
                <DialogTitle className="mt-6 text-2xl text-white sm:text-[1.75rem]">
                  {title}
                </DialogTitle>
                <DialogDescription className="mt-2 text-sm leading-relaxed text-brand-200">
                  {description}
                </DialogDescription>
              </DialogHeader>
            </div>
            <ul className="relative hidden space-y-3 md:block">
              {proof.map((p) => (
                <li key={p.text} className="flex items-start gap-3 text-sm text-brand-100">
                  <p.icon className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
                  <span>{p.text}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Form */}
          <div className="bg-card p-6 sm:p-8">
            <LeadForm type={type} defaultCourse={defaultCourse} compact />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
