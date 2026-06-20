import { Suspense } from "react";
import type { Metadata } from "next";
import { PageHero } from "@/components/site/section";
import { CourseSearch } from "@/components/courses/course-search";
import { CtaBand } from "@/components/site/cta-band";

export const metadata: Metadata = {
  title: "Search Courses — 50+ Programs in Germany & Austria",
  description:
    "Search and filter 50+ Bachelor's and Master's programs at public universities in Germany and Austria by country, degree, field, language, tuition and duration.",
};

export default function CoursesPage() {
  return (
    <>
      <PageHero
        eyebrow="Course Search"
        title="Find your program"
        subtitle="Filter 50+ public-university programs by country, degree, field, language, tuition and duration."
      />
      <Suspense>
        <CourseSearch />
      </Suspense>
      <CtaBand
        title="Found programs you like?"
        subtitle="Save them to your dashboard and let an advisor build your application plan for free."
      />
    </>
  );
}
