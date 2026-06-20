import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { Toaster } from "@/components/toaster";
import { FloatingCTA } from "@/components/site/floating-cta";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
});

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://studypatheurope.com"),
  title: {
    default: "StudyPath Europe — Study at Public Universities in Germany & Austria",
    template: "%s · StudyPath Europe",
  },
  description:
    "Discover tuition-free public universities in Germany and Austria. Search 50+ programs, check your eligibility, get free career guidance and personalised admissions support.",
  keywords: [
    "study in Germany",
    "study in Austria",
    "public universities Germany",
    "free tuition Germany",
    "international students Europe",
    "Masters in Germany",
    "study abroad consultation",
  ],
  openGraph: {
    title: "StudyPath Europe — Study at Public Universities in Germany & Austria",
    description:
      "Search programs, check eligibility, and get free guidance for studying in Germany & Austria.",
    type: "website",
    locale: "en_US",
    siteName: "StudyPath Europe",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body className="font-sans">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <Toaster />
        <FloatingCTA />
      </body>
    </html>
  );
}
