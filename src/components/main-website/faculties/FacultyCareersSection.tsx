import React from "react";
import Link from "next/link";
import { SectionHeading } from "@/components/shared";

export interface CareerItem {
  number: string;
  title: string;
  description: string;
}

interface FacultyCareersSectionProps {
  careers?: CareerItem[];
  facultySlug?: string;
  kicker?: string;
  title?: string;
  buttonText?: string;
  buttonHref?: string;
}

// Career paths per faculty, derived from each faculty's programmes in
// src/data/faculties.json so the cards match the degree on the page.
const facultyCareersMap: Record<string, CareerItem[]> = {
  "finance-trade-accounting": [
    {
      number: "01",
      title: "Financial Analyst",
      description:
        "Financial markets, investment analysis and data-driven decision making in banks and companies.",
    },
    {
      number: "02",
      title: "Accountant & Auditor",
      description:
        "Financial reporting, taxation and audit for businesses, institutions and audit practices.",
    },
    {
      number: "03",
      title: "Trade & Logistics Specialist",
      description:
        "Domestic and international trade operations, logistics, customs and commercial law.",
    },
    {
      number: "04",
      title: "Marketing Manager",
      description:
        "Marketing strategy and business management for trade and service companies in a digital era.",
    },
    {
      number: "05",
      title: "Economist & Policy Analyst",
      description:
        "Micro and macroeconomic theory, economic policy and quantitative analysis for institutions and consultancies.",
    },
    {
      number: "06",
      title: "Economics & Business Researcher",
      description:
        "Doctoral research in economics and business for academic and applied research careers.",
    },
  ],
  "foreign-languages": [
    {
      number: "01",
      title: "Translator & Interpreter",
      description:
        "Legal, literary, commercial and conference interpretation - in agencies, institutions or freelance.",
    },
    {
      number: "02",
      title: "Language Teacher & Educator",
      description:
        "Secondary and higher education, language schools, curriculum design and educational publishing.",
    },
    {
      number: "03",
      title: "Communications & PR Specialist",
      description:
        "Corporate communications, media relations, brand content and international marketing roles.",
    },
    {
      number: "04",
      title: "Diplomat & Cultural Attaché",
      description:
        "Ministry of Foreign Affairs, cultural institutes, international organisations and NGOs.",
    },
    {
      number: "05",
      title: "Content Writer & Editor",
      description:
        "Digital publishing, journalism, copywriting and editorial roles in English-language media.",
    },
    {
      number: "06",
      title: "Language Consultant & Researcher",
      description:
        "Applied linguistics research, language technology companies and postgraduate academic careers.",
    },
  ],
  "management-sports": [
    {
      number: "01",
      title: "Sports Club Manager",
      description:
        "Strategic leadership of sports clubs and sport complexes, from budgets to daily operations.",
    },
    {
      number: "02",
      title: "Sports Federation Administrator",
      description:
        "Governance and administration roles in athletic federations and sports organisations.",
    },
    {
      number: "03",
      title: "Sporting Event Manager",
      description:
        "Planning and running sporting events, from local competitions to international tournaments.",
    },
    {
      number: "04",
      title: "Coach & Athletic Trainer",
      description:
        "Scientific conditioning, tactical preparation and youth athlete development in clubs and academies.",
    },
    {
      number: "05",
      title: "Sports Marketing & Sponsorship Specialist",
      description:
        "Sports rights, sponsorship and athlete representation for clubs, brands and agencies.",
    },
    {
      number: "06",
      title: "Sports Science Researcher",
      description:
        "Doctoral research in athletic performance systems, kinesiology and sport sociology.",
    },
  ],
  "information-technologies": [
    {
      number: "01",
      title: "Software Engineer",
      description:
        "Full-stack development with modern frameworks, databases and enterprise software architecture.",
    },
    {
      number: "02",
      title: "Cloud & Systems Engineer",
      description:
        "Enterprise cloud platforms, system administration and network infrastructure for IT teams.",
    },
    {
      number: "03",
      title: "Cybersecurity Specialist",
      description:
        "Network security, penetration testing, threat intelligence and security compliance.",
    },
    {
      number: "04",
      title: "AI & Data Scientist",
      description:
        "Machine learning pipelines, deep learning, NLP and big data architectures.",
    },
    {
      number: "05",
      title: "Systems Architect",
      description:
        "System design and distributed systems for scalable enterprise software platforms.",
    },
    {
      number: "06",
      title: "Computer Science Researcher",
      description:
        "Doctoral research in algorithmic optimisation, distributed systems and neural computing.",
    },
  ],
  "mathematics-computer-science": [
    {
      number: "01",
      title: "Applied Mathematician & Modeler",
      description:
        "Differential equations, numerical analysis and mathematical optimisation for industry and science.",
    },
    {
      number: "02",
      title: "Quantitative Analyst",
      description:
        "Risk modeling, quantitative finance and pricing derivatives for financial institutions.",
    },
    {
      number: "03",
      title: "Actuary",
      description:
        "Actuarial computations and risk assessment for insurance and pension funds.",
    },
    {
      number: "04",
      title: "Cryptography Engineer",
      description:
        "Cryptographic protocol design, formal methods and security engineering.",
    },
    {
      number: "05",
      title: "Algorithm Engineer",
      description:
        "Graph algorithms, complexity theory and high-performance computing systems.",
    },
    {
      number: "06",
      title: "Mathematics Researcher",
      description:
        "Doctoral research in topology, algebra, analysis and applied computational mathematics.",
    },
  ],
  psychology: [
    {
      number: "01",
      title: "Clinical Psychologist",
      description:
        "Psychological diagnostics and clinical intervention in hospitals and mental health clinics.",
    },
    {
      number: "02",
      title: "Psychotherapist & Counsellor",
      description:
        "Counseling psychology with evidence-based approaches such as CBT and systemic modalities.",
    },
    {
      number: "03",
      title: "Organizational & HR Psychologist",
      description:
        "Workplace behavior, talent development, leadership assessment and employee wellbeing.",
    },
    {
      number: "04",
      title: "Educational Psychologist",
      description:
        "Developmental psychology, learning support and student counseling in schools and universities.",
    },
    {
      number: "05",
      title: "Neuropsychology & Health Specialist",
      description:
        "Neuropsychology and health psychology in clinical and rehabilitation settings.",
    },
    {
      number: "06",
      title: "Psychology Researcher",
      description:
        "Research design, psychological testing and behavioral science in academia and research institutes.",
    },
  ],
};

const defaultCareers: CareerItem[] = [
  {
    number: "01",
    title: "Industry Specialist",
    description:
      "Specialist roles in the field of your degree, in companies and institutions.",
  },
  {
    number: "02",
    title: "Project Coordinator",
    description:
      "Planning and coordinating projects with teams, clients and partners.",
  },
  {
    number: "03",
    title: "Consultant",
    description:
      "Advisory work applying your subject expertise to real organisational problems.",
  },
  {
    number: "04",
    title: "Public Sector Professional",
    description:
      "Roles in public institutions and non-profit organisations in your field.",
  },
  {
    number: "05",
    title: "Entrepreneur",
    description:
      "Building your own practice, studio or company around your expertise.",
  },
  {
    number: "06",
    title: "Researcher & Academic",
    description:
      "Postgraduate study and research careers at universities and institutes.",
  },
];

export default function FacultyCareersSection({
  careers,
  facultySlug,
  kicker = "CAREERS & INDUSTRY · YOUR NEXT CHAPTER",
  title = "WHAT CAN YOU DO WITH THIS DEGREE?",
  buttonText = "CAREERS & INDUSTRY PAGE",
  buttonHref = "/career-industry",
}: FacultyCareersSectionProps) {
  const resolvedCareers =
    careers ||
    (facultySlug ? facultyCareersMap[facultySlug] : undefined) ||
    defaultCareers;
  return (
    <section className="bg-[#113565] py-16 lg:py-24 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <div className="h-[2px] w-8 bg-[#D5A754] mb-3" />
            <p className="text-xs font-bold uppercase tracking-wider text-[#D5A754]">
              {kicker}
            </p>
            <SectionHeading className="text-white uppercase mt-2">
              {title}
            </SectionHeading>
          </div>

          <div>
            <Link
              href={buttonHref}
              className="inline-flex items-center justify-center rounded-lg border border-sky-400/30 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-300 transition hover:border-[#D5A754] hover:text-white"
            >
              {buttonText}
            </Link>
          </div>
        </div>

        {/* 6 Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resolvedCareers.map((card) => (
            <div
              key={card.number}
              className="group rounded-2xl border border-white/10 bg-[#16355C]/35 p-6 sm:p-7 transition duration-200 hover:border-amber-400/40 hover:bg-[#16355C]/50 flex flex-col justify-between"
            >
              <div>
                <span className="text-xs font-semibold text-slate-400 font-mono">
                  {card.number}
                </span>
                <h3 className="mt-3 text-base font-bold text-white transition group-hover:text-amber-300">
                  {card.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
