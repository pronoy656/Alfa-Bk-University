"use client";

import React from "react";
import Link from "next/link";
import { CalendarDays, Flag, FileCheck2, AlarmClock, GraduationCap } from "lucide-react";
import { academicCalendar } from "./studentMockData";

const typeStyles: Record<string, string> = {
  Semester: "bg-blue-50 text-blue-700 border-blue-200",
  Registration: "bg-amber-50 text-amber-800 border-amber-200",
  Exam: "bg-red-50 text-red-700 border-red-200",
  Holiday: "bg-emerald-50 text-emerald-700 border-emerald-200",
};

export default function AcademicCalendarView() {
  const cal = academicCalendar;
  const summary = [
    { icon: CalendarDays, label: "Semester Start", value: cal.semesterStart, sub: `${cal.semesterName} · currently ${cal.currentWeek}` },
    { icon: FileCheck2, label: "Registration Deadline", value: cal.registrationDeadline, sub: `Add/drop until ${cal.addDropDeadline}` },
    { icon: AlarmClock, label: "Examinations", value: `Midterm ${cal.midtermStart}`, sub: `Final exams from ${cal.finalExamStart}` },
    { icon: Flag, label: "Semester End", value: cal.semesterEnd, sub: "Results published in January 2027" },
  ];

  return (
    <div className="w-full space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1E36] tracking-tight">Academic Calendar</h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-500 font-medium">
            {cal.semesterName} semester deadlines and key dates · {cal.currentWeek}
          </p>
        </div>
        <Link href="/dashboard/student/documents"
          className="text-xs font-bold text-[#C69234] hover:underline self-start sm:self-auto">
          Download calendar PDF from Documents →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {summary.map((s) => (
          <div key={s.label} className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs">
            <s.icon className="w-5 h-5 text-[#C69234]" />
            <span className="mt-3 block text-[11px] font-bold text-slate-400 tracking-wider uppercase">{s.label}</span>
            <span className="mt-1 block text-base font-black text-slate-900">{s.value}</span>
            <span className="mt-1 block text-xs text-slate-500">{s.sub}</span>
          </div>
        ))}
      </div>

      <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-2xs">
        <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <GraduationCap className="w-5 h-5 text-[#C69234]" /> {cal.semesterName} Key Dates
        </h2>
        <div className="mt-5 space-y-0">
          {cal.events.map((ev, i) => (
            <div key={ev.title} className="relative flex gap-4 pb-6 last:pb-0">
              {i < cal.events.length - 1 && (
                <span className="absolute left-[7px] top-5 bottom-0 w-px bg-slate-200" />
              )}
              <span className="relative mt-1.5 h-3.5 w-3.5 rounded-full bg-[#C69234] ring-4 ring-amber-50 shrink-0" />
              <div className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-4 flex-1">
                <span className="text-xs font-black text-[#0B1E36] whitespace-nowrap sm:w-44 shrink-0">{ev.date}</span>
                <div>
                  <p className="text-sm font-bold text-slate-900 flex flex-wrap items-center gap-2">
                    {ev.title}
                    <span className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${typeStyles[ev.type] ?? typeStyles.Semester}`}>
                      {ev.type}
                    </span>
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">{ev.detail}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
