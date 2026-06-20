import Link from "next/link";
import { GraduationCap, Mail, Phone, MapPin } from "lucide-react";
import { navLinks } from "@/lib/data/content";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-brand-950 text-brand-100">
      <div className="container grid gap-10 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="space-y-4">
          <Link href="/" className="flex items-center gap-2 font-display text-lg font-bold text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gold-500 text-brand-950">
              <GraduationCap className="h-5 w-5" />
            </span>
            StudyPath<span className="text-gold-400">Europe</span>
          </Link>
          <p className="max-w-xs text-sm text-brand-200/80">
            Your guided path to tuition-free and low-cost public universities in Germany and Austria.
          </p>
          <div className="space-y-2 text-sm text-brand-200/80">
            <p className="flex items-center gap-2"><Mail className="h-4 w-4" /> hello@studypatheurope.com</p>
            <p className="flex items-center gap-2"><Phone className="h-4 w-4" /> +49 30 1234 5678</p>
            <p className="flex items-center gap-2"><MapPin className="h-4 w-4" /> Berlin · Vienna</p>
          </div>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold text-white">Platform</h4>
          <ul className="space-y-2.5 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-brand-200/80 transition-colors hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold text-white">Resources</h4>
          <ul className="space-y-2.5 text-sm text-brand-200/80">
            <li><Link href="/eligibility" className="hover:text-white">Eligibility Checker</Link></li>
            <li><Link href="/career-guidance" className="hover:text-white">Career Wizard</Link></li>
            <li><Link href="/compare" className="hover:text-white">Germany vs Austria</Link></li>
            <li><Link href="/courses" className="hover:text-white">Browse Programs</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold text-white">Get started</h4>
          <ul className="space-y-2.5 text-sm text-brand-200/80">
            <li>Book free consultation</li>
            <li>Download study guide</li>
            <li>Talk to an advisor</li>
            <li>Student dashboard</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container flex flex-col items-center justify-between gap-3 py-6 text-xs text-brand-300/70 sm:flex-row">
          <p>© {new Date().getFullYear()} StudyPath Europe. A student acquisition & guidance platform.</p>
          <p>Demo / proof-of-concept · Mock data for illustration.</p>
        </div>
      </div>
    </footer>
  );
}
