import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Home,
} from "lucide-react";
import { HeroTitle, Subtitle } from "@/components/shared/Typography";

export const metadata = {
  title: "Admissions | Alfa BK University",
  description:
    "Admissions procedures, enrollment criteria, and application forms for Alfa BK University.",
};

const relatedLinks = [
  { label: "Apply Now (Online Registration)", href: "/apply-now" },
  { label: "All Study Programs", href: "/programs" },
  { label: "University Documents & Regulations", href: "/university/documents" },
  { label: "Contact Admissions Office", href: "/university/contact" },
];

const admissionSteps = [
  {
    title: "Choose your program",
    text: "Browse the study programs and pick the degree and department that match your previous education and goals.",
  },
  {
    title: "Submit the online application",
    text: "Complete the Apply Now form with your personal details, previous institution and result, guardian contact, and statement of purpose.",
  },
  {
    title: "Document verification",
    text: "The admissions office reviews your application and verifies your academic transcripts, certificates, and ID documents.",
  },
  {
    title: "Confirmation & enrollment",
    text: "Eligible applicants are contacted by the admissions office to complete enrollment and semester registration.",
  },
];

const requirements = [
  "Completed previous education relevant to the program you are applying for",
  "Academic transcripts and certificates from your previous institution",
  "Valid photo ID and passport-size photographs",
  "Guardian contact information for the application form",
  "A short statement of purpose explaining why you want to join the program",
];

export default function AdmissionsPage() {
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
            Admissions & Enrollment
          </span>
        </nav>

        <div className="rounded-2xl border border-slate-200 bg-white p-8 md:p-12 shadow-sm">
          <div className="inline-block rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700 mb-4">
            Admissions 2026/2027
          </div>
          <HeroTitle className="text-slate-900 mb-4">
            Admissions & Enrollment
          </HeroTitle>
          <Subtitle className="text-slate-600 max-w-2xl">
            Start your academic journey with Alfa BK University. Choose your
            preferred study program, learn about entrance qualifications, and
            complete your registration through the online application form.
          </Subtitle>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/apply-now"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-700 text-sm font-semibold text-white hover:bg-blue-800 transition shadow-sm"
            >
              <span>Apply Now</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/programs"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 transition"
            >
              <span>Browse Study Programs</span>
            </Link>
          </div>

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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900">
              How to Apply
            </h2>
            <div className="mt-6 space-y-6">
              {admissionSteps.map((step, index) => (
                <div key={step.title} className="flex items-start gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-sm font-bold text-blue-700">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {step.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <Link
              href="/apply-now"
              className="mt-8 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-700 text-sm font-semibold text-white hover:bg-blue-800 transition shadow-sm"
            >
              <span>Start Your Application</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900">
              What You Will Need
            </h2>
            <ul className="mt-6 space-y-4">
              {requirements.map((requirement) => (
                <li key={requirement} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  <span className="text-sm leading-relaxed text-slate-600">
                    {requirement}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-8 rounded-xl bg-slate-50 border border-dashed border-slate-300 p-5">
              <p className="text-sm leading-relaxed text-slate-700">
                Not sure which program fits you? Compare the programs first,
                then submit one application for your preferred program and
                department.
              </p>
              <Link
                href="/programs"
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 transition"
              >
                <span>Compare Study Programs</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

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
