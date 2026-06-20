"use client";

import * as React from "react";
import Link from "next/link";
import { Bookmark, GraduationCap, Compass, CalendarCheck, ListChecks, Trash2, ArrowRight, Plus } from "lucide-react";
import { motion } from "framer-motion";
import { useStore, defaultChecklist } from "@/lib/store";
import { courses } from "@/lib/data/courses";
import { universities } from "@/lib/data/universities";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { LeadDialog } from "@/components/lead-dialog";
import { formatCurrency } from "@/lib/utils";

function Empty({ icon: Icon, title, cta, href }: { icon: typeof Bookmark; title: string; cta: string; href: string }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border p-12 text-center">
      <Icon className="h-8 w-8 text-muted-foreground" />
      <p className="mt-3 font-medium">{title}</p>
      <Button asChild variant="outline" className="mt-4"><Link href={href}>{cta} <ArrowRight className="h-4 w-4" /></Link></Button>
    </div>
  );
}

export function Dashboard() {
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);

  const savedCourses = useStore((s) => s.savedCourses);
  const savedUniversities = useStore((s) => s.savedUniversities);
  const leads = useStore((s) => s.leads);
  const assessments = useStore((s) => s.assessments);
  const checklist = useStore((s) => s.checklist);
  const toggleCourse = useStore((s) => s.toggleCourse);
  const toggleUniversity = useStore((s) => s.toggleUniversity);
  const toggleChecklist = useStore((s) => s.toggleChecklist);

  if (!mounted) return <div className="container py-20 text-center text-muted-foreground">Loading your dashboard…</div>;

  const myCourses = courses.filter((c) => savedCourses.includes(c.id));
  const myUnis = universities.filter((u) => savedUniversities.includes(u.id));
  const done = defaultChecklist.filter((i) => checklist[i.key]).length;
  const checklistPct = Math.round((done / defaultChecklist.length) * 100);

  const stats = [
    { icon: Bookmark, label: "Saved courses", value: myCourses.length },
    { icon: GraduationCap, label: "Saved universities", value: myUnis.length },
    { icon: Compass, label: "Assessments", value: assessments.length },
    { icon: CalendarCheck, label: "Consultations", value: leads.length },
  ];

  return (
    <div className="container py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">Welcome back 👋</h1>
          <p className="mt-1 text-muted-foreground">Track your shortlist, results and application progress in one place.</p>
        </div>
        <LeadDialog type="Book Free Consultation" trigger={<Button>Book a consultation <Plus className="h-4 w-4" /></Button>} />
      </div>

      {/* stat cards */}
      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {stats.map((s) => (
          <motion.div key={s.label} whileHover={{ y: -3 }} className="rounded-2xl border border-border bg-card p-5">
            <s.icon className="h-6 w-6 text-brand-600" />
            <p className="mt-3 font-display text-3xl font-bold">{s.value}</p>
            <p className="text-sm text-muted-foreground">{s.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
        <Tabs defaultValue="courses">
          <TabsList className="flex-wrap">
            <TabsTrigger value="courses">Saved Courses</TabsTrigger>
            <TabsTrigger value="unis">Universities</TabsTrigger>
            <TabsTrigger value="results">Assessments</TabsTrigger>
            <TabsTrigger value="leads">Consultations</TabsTrigger>
          </TabsList>

          <TabsContent value="courses">
            {myCourses.length === 0 ? (
              <Empty icon={Bookmark} title="No saved courses yet" cta="Browse courses" href="/courses" />
            ) : (
              <div className="space-y-3">
                {myCourses.map((c) => (
                  <div key={c.id} className="flex items-center justify-between rounded-2xl border border-border bg-card p-4">
                    <div>
                      <p className="font-semibold">{c.program}</p>
                      <p className="text-sm text-muted-foreground">{c.university} · {c.city}, {c.country}</p>
                      <div className="mt-1 flex gap-2 text-xs">
                        <Badge variant="secondary">{c.degree}</Badge>
                        <Badge variant="muted">{c.language}</Badge>
                        <Badge variant="success">{c.tuitionPerYear === 0 ? "Free" : formatCurrency(c.tuitionPerYear)}</Badge>
                      </div>
                    </div>
                    <button onClick={() => toggleCourse(c.id)} className="rounded-full p-2 text-muted-foreground hover:bg-muted hover:text-rose-600">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="unis">
            {myUnis.length === 0 ? (
              <Empty icon={GraduationCap} title="No saved universities yet" cta="Explore universities" href="/universities" />
            ) : (
              <div className="space-y-3">
                {myUnis.map((u) => (
                  <div key={u.id} className="flex items-center justify-between rounded-2xl border border-border bg-card p-4">
                    <div>
                      <Link href={`/universities/${u.id}`} className="font-semibold hover:text-brand-700">{u.name}</Link>
                      <p className="text-sm text-muted-foreground">{u.city}, {u.country} · World rank #{u.worldRanking}</p>
                    </div>
                    <button onClick={() => toggleUniversity(u.id)} className="rounded-full p-2 text-muted-foreground hover:bg-muted hover:text-rose-600">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="results">
            {assessments.length === 0 ? (
              <Empty icon={Compass} title="No career assessments yet" cta="Take the career quiz" href="/career-guidance" />
            ) : (
              <div className="space-y-3">
                {assessments.map((a) => (
                  <div key={a.id} className="rounded-2xl border border-border bg-card p-5">
                    <div className="flex items-center justify-between">
                      <p className="font-semibold">Career assessment</p>
                      <span className="text-xs text-muted-foreground">{new Date(a.createdAt).toLocaleDateString()}</span>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {a.fields.map((f) => <Badge key={f}>{f}</Badge>)}
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">Destination: {a.country} · Budget: {a.budget || "—"} · Industry: {a.industry || "—"}</p>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="leads">
            {leads.length === 0 ? (
              <Empty icon={CalendarCheck} title="No consultation requests yet" cta="Book a consultation" href="/" />
            ) : (
              <div className="space-y-3">
                {leads.map((l) => (
                  <div key={l.id} className="rounded-2xl border border-border bg-card p-5">
                    <div className="flex items-center justify-between">
                      <Badge>{l.type}</Badge>
                      <span className="text-xs text-muted-foreground">{new Date(l.createdAt).toLocaleString()}</span>
                    </div>
                    <p className="mt-2 font-semibold">{l.name}</p>
                    <p className="text-sm text-muted-foreground">{l.course || "—"} · {l.destination} · {l.email}</p>
                    <Badge variant="warning" className="mt-2">Status: Advisor will contact you</Badge>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>

        {/* checklist sidebar */}
        <aside className="h-fit rounded-2xl border border-border bg-card p-6 lg:sticky lg:top-24">
          <div className="flex items-center gap-2">
            <ListChecks className="h-5 w-5 text-brand-600" />
            <h3 className="font-display text-lg font-semibold">Application checklist</h3>
          </div>
          <div className="mt-4">
            <div className="mb-2 flex justify-between text-sm">
              <span className="font-medium">{done}/{defaultChecklist.length} done</span>
              <span className="text-muted-foreground">{checklistPct}%</span>
            </div>
            <Progress value={checklistPct} />
          </div>
          <ul className="mt-5 space-y-2">
            {defaultChecklist.map((item) => {
              const checked = !!checklist[item.key];
              return (
                <li key={item.key}>
                  <button
                    onClick={() => toggleChecklist(item.key)}
                    className="flex w-full items-center gap-3 rounded-xl p-2 text-left text-sm transition-colors hover:bg-muted"
                  >
                    <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 ${checked ? "border-brand-600 bg-brand-600" : "border-border"}`}>
                      {checked && <span className="text-[10px] font-bold text-white">✓</span>}
                    </span>
                    <span className={checked ? "text-muted-foreground line-through" : ""}>{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          {checklistPct === 100 && (
            <p className="mt-4 rounded-xl bg-emerald-50 p-3 text-center text-sm font-medium text-emerald-700">🎉 You&apos;re application-ready!</p>
          )}
        </aside>
      </div>
    </div>
  );
}
