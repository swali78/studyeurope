"use client";

import { ArrowRight, Download, Phone } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { LeadDialog } from "@/components/lead-dialog";

export function CtaBand({
  title = "Ready to start your journey to Europe?",
  subtitle = "Book a free consultation and get a personalised roadmap to your dream university — eligibility, programs, costs and visa, all mapped out.",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="container py-20">
      <Reveal>
        <div className="grain relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 via-brand-800 to-brand-950 px-8 py-16 text-center text-white sm:px-16">
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gold-500/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-brand-400/25 blur-3xl" />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl text-balance">
              {title}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-brand-100/90">{subtitle}</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <LeadDialog
                type="Book Free Consultation"
                trigger={
                  <Button size="lg" variant="accent" className="shadow-xl">
                    Book Free Consultation <ArrowRight className="h-4 w-4" />
                  </Button>
                }
              />
              <LeadDialog
                type="Download Study Guide"
                title="Download the free study guide"
                description="Get our 40-page guide to studying in Germany & Austria — costs, deadlines, visa steps and a program shortlist."
                trigger={
                  <Button size="lg" variant="outline" className="border-white/30 bg-white/10 text-white hover:bg-white/20">
                    <Download className="h-4 w-4" /> Download Study Guide
                  </Button>
                }
              />
              <LeadDialog
                type="Talk to an Advisor"
                title="Talk to an advisor"
                trigger={
                  <Button size="lg" variant="ghost" className="text-white hover:bg-white/10">
                    <Phone className="h-4 w-4" /> Talk to an Advisor
                  </Button>
                }
              />
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
