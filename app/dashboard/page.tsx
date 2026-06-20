import type { Metadata } from "next";
import { Dashboard } from "@/components/dashboard/dashboard";

export const metadata: Metadata = {
  title: "Student Dashboard",
  description:
    "Your StudyPath dashboard — saved courses and universities, career assessment results, consultation requests and your application checklist.",
};

export default function DashboardPage() {
  return <Dashboard />;
}
