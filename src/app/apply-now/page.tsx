import Link from "next/link";
import { ArrowLeft, ChevronRight, Home } from "lucide-react";
import { HeroTitle, Subtitle } from "@/components/shared/Typography";
import ApplicationForm from "./ApplicationForm";

export const metadata = {
  title: "Apply Now | Alfa BK University Admissions",
  description: "Online application and enrollment form for Alfa BK University.",
};

const relatedLinks = [
  { label: "Study Programs", href: "/programs" },
  { label: "Admissions & Enrollment", href: "/admissions" },
  { label: "University Documents", href: "/university/documents" },
  { label: "Contact Admissions Office", href: "/university/contact" },
];

export default function ApplyNowPage() {
  return (
    <div className="min-h-[calc(100vh-180px)] bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto space-y-8">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-sm text-slate-500"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-1 hover:text-blue-700 transition"
          >
            <Home className="w-4 h-4" />
            <span>Home</span>
          </Link>
          <ChevronRight className="w-4 h-4 text-slate-400" />
          <span className="text-slate-600">Admissions 2026/2027</span>
          <ChevronRight className="w-4 h-4 text-slate-400" />
          <span className="font-semibold text-slate-900">
            Admissions & Apply Now
          </span>
        </nav>

        <div className="rounded-2xl border border-slate-200 bg-white p-8 md:p-12 shadow-sm">
          <div className="inline-block rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700 mb-4">
            Admissions 2026/2027
          </div>
          <HeroTitle className="text-slate-900 mb-4">
            Admissions & Apply Now
          </HeroTitle>
          <Subtitle className="text-slate-600 max-w-2xl">
            Start your academic journey with Alfa BK University. Choose your
            preferred study program, complete the application form below, and
            the admissions office will guide you through document verification
            and enrollment.
          </Subtitle>

          <div className="mt-8">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-3">
              Related Pages
            </h3>
            <div className="flex flex-wrap gap-2">
              {relatedLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 hover:bg-blue-600 hover:text-white transition text-xs font-medium"
                >
                  <span>{link.label}</span>
                  <ChevronRight className="w-3 h-3" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        <ApplicationForm />

        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
