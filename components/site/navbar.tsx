"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";
import { navLinks } from "@/lib/data/content";
import { Button } from "@/components/ui/button";
import { LeadDialog } from "@/components/lead-dialog";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled ? "border-b border-border bg-background/85 backdrop-blur-lg" : "bg-transparent"
      )}
    >
      <div className="container flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 font-display text-lg font-bold tracking-tight">
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-brand-900 text-white shadow-md shadow-brand-900/30">
            <GraduationCap className="h-5 w-5" />
            <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-background bg-gold-500" />
          </span>
          <span className="text-brand-950">StudyPath</span>
          <span className="text-gold-600">Europe</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                "rounded-full px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
                pathname === l.href && "bg-gold-50 text-gold-700"
              )}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Button asChild variant="ghost" size="sm">
            <Link href="/courses">Search Courses</Link>
          </Button>
          <LeadDialog
            type="Book Free Consultation"
            trigger={<Button size="sm">Get Free Consultation</Button>}
          />
        </div>

        <button
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border lg:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-b border-border bg-background lg:hidden"
          >
            <div className="container flex flex-col gap-1 py-4">
              {navLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className={cn(
                    "rounded-xl px-4 py-3 text-sm font-medium transition-colors hover:bg-muted",
                    pathname === l.href && "bg-gold-50 text-gold-700"
                  )}
                >
                  {l.label}
                </Link>
              ))}
              <LeadDialog
                type="Book Free Consultation"
                trigger={<Button className="mt-2 w-full">Get Free Consultation</Button>}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
