import React from "react";
import { getFacultyTheme } from "./facultyTheme";

export interface KeyInfoItem {
  kicker: string;
  text: string;
}

interface FacultyKeyInfoBarProps {
  items?: KeyInfoItem[];
  facultySlug?: string;
}

const facultyKeyInfoMap: Record<string, KeyInfoItem[]> = {
  "foreign-languages": [
    {
      kicker: "WHY STUDY HERE?",
      text: "Expert faculty, EU-recognised qualifications and a career-first curriculum.",
    },
    {
      kicker: "WHAT WILL I LEARN?",
      text: "Anglistics, linguistics theory, translation, teaching methodology and cross-cultural communication.",
    },
    {
      kicker: "WHAT CAN I BECOME?",
      text: "Translator, teacher, diplomat, communications specialist or language consultant.",
    },
    {
      kicker: "HOW DO I APPLY?",
      text: "Applications open for 2026/2027. Contact the faculty office or apply online.",
    },
  ],
  "finance-trade-accounting": [
    {
      kicker: "WHY STUDY HERE?",
      text: "Expert faculty, EU-recognised qualifications and a career-first curriculum.",
    },
    {
      kicker: "WHAT WILL I LEARN?",
      text: "Economics, financial analysis, global trade, corporate banking and accounting.",
    },
    {
      kicker: "WHAT CAN I BECOME?",
      text: "Financial analyst, auditor, trade specialist, corporate banker or consultant.",
    },
    {
      kicker: "HOW DO I APPLY?",
      text: "Applications open for 2026/2027. Contact the faculty office or apply online.",
    },
  ],
  "management-sports": [
    {
      kicker: "WHY STUDY HERE?",
      text: "Expert faculty and a career-first curriculum.",
    },
    {
      kicker: "WHAT WILL I LEARN?",
      text: "Sports club leadership, event management, coaching science, sports marketing and federation governance.",
    },
    {
      kicker: "WHAT CAN I BECOME?",
      text: "Club manager, coach, event manager, federation administrator or sports marketing specialist.",
    },
    {
      kicker: "HOW DO I APPLY?",
      text: "Applications open for 2026/2027. Contact the faculty office or apply online.",
    },
  ],
  "information-technologies": [
    {
      kicker: "WHY STUDY HERE?",
      text: "Expert faculty and a career-first curriculum.",
    },
    {
      kicker: "WHAT WILL I LEARN?",
      text: "Software engineering, cloud systems, cybersecurity, artificial intelligence and data analytics.",
    },
    {
      kicker: "WHAT CAN I BECOME?",
      text: "Software engineer, cloud engineer, cybersecurity specialist, data scientist or systems architect.",
    },
    {
      kicker: "HOW DO I APPLY?",
      text: "Applications open for 2026/2027. Contact the faculty office or apply online.",
    },
  ],
  "mathematics-computer-science": [
    {
      kicker: "WHY STUDY HERE?",
      text: "Expert faculty and a career-first curriculum.",
    },
    {
      kicker: "WHAT WILL I LEARN?",
      text: "Applied mathematics, mathematical modeling, algorithms, cryptography and financial mathematics.",
    },
    {
      kicker: "WHAT CAN I BECOME?",
      text: "Quantitative analyst, actuary, cryptography engineer, algorithm engineer or researcher.",
    },
    {
      kicker: "HOW DO I APPLY?",
      text: "Applications open for 2026/2027. Contact the faculty office or apply online.",
    },
  ],
  psychology: [
    {
      kicker: "WHY STUDY HERE?",
      text: "Expert faculty and a career-first curriculum.",
    },
    {
      kicker: "WHAT WILL I LEARN?",
      text: "Clinical, cognitive, developmental and organizational psychology, testing and research design.",
    },
    {
      kicker: "WHAT CAN I BECOME?",
      text: "Clinical psychologist, counsellor, HR psychologist, educational psychologist or researcher.",
    },
    {
      kicker: "HOW DO I APPLY?",
      text: "Applications open for 2026/2027. Contact the faculty office or apply online.",
    },
  ],
};

const defaultKeyInfo: KeyInfoItem[] = [
  {
    kicker: "WHY STUDY HERE?",
    text: "Expert faculty and a career-first curriculum.",
  },
  {
    kicker: "WHAT WILL I LEARN?",
    text: "A career-first curriculum combining theory with practical, project-based study.",
  },
  {
    kicker: "WHAT CAN I BECOME?",
    text: "A specialist in your field, ready for industry or postgraduate study.",
  },
  {
    kicker: "HOW DO I APPLY?",
    text: "Applications open for 2026/2027. Contact the faculty office or apply online.",
  },
];

export default function FacultyKeyInfoBar({
  items,
  facultySlug = "foreign-languages",
}: FacultyKeyInfoBarProps) {
  const resolvedItems =
    items || facultyKeyInfoMap[facultySlug] || defaultKeyInfo;
  const theme = getFacultyTheme(facultySlug);

  return (
    <section
      className="text-white border-t transition-colors duration-200"
      style={{
        backgroundColor: theme.keyInfoBg,
        borderColor: theme.keyInfoBorder,
      }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {resolvedItems.map((item, idx) => (
            <div
              key={idx}
              className={`${
                idx !== 0 ? "lg:border-l lg:pl-6" : ""
              }`}
              style={idx !== 0 ? { borderColor: theme.keyInfoBorder } : undefined}
            >
              <h4
                className="text-[11px] font-bold tracking-wider uppercase transition-colors"
                style={{ color: theme.keyInfoKickerColor }}
              >
                {item.kicker}
              </h4>
              <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
