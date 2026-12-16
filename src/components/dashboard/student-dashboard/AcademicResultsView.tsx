"use client";

import React, { useState } from "react";
import { Download, ChevronDown, ChevronUp } from "lucide-react";
import {
  GRADE_SCHEME,
  currentSemesterResults,
  previousSemesterResults,
  type ResultCourse,
} from "./studentMockData";

function ComponentBreakdown({ course }: { course: ResultCourse }) {
  const values: Record<string, number | null> = {
    Assignment: course.components.assignment,
    Quiz: course.components.quiz,
    Midterm: course.components.midterm,
    Final: course.components.final,
  };
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-3">
      {GRADE_SCHEME.map(({ component, marks }) => {
        const value = values[component];
        return (
          <div key={component} className="rounded-xl bg-slate-50 border border-slate-100 p-3 text-center">
            <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide">
              {component} / {marks}
            </span>
            <span className="block text-sm font-black text-slate-900 mt-1">
              {value === null ? "Pending" : value}
            </span>
            <div className="mt-2 h-1.5 rounded-full bg-slate-200 overflow-hidden">
              <div
                className="h-full bg-[#C69234] rounded-full"
                style={{ width: `${value === null ? 0 : (value / marks) * 100}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

function ResultTable({ courses, current }: { courses: ResultCourse[]; current?: boolean }) {
  const [expanded, setExpanded] = useState<string | null>(null);
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-xs min-w-[640px]">
        <thead>
          <tr className="text-[11px] font-bold text-slate-400 border-b border-slate-100">
            <th className="pb-3 uppercase tracking-wider">Course Name</th>
            <th className="pb-3 uppercase tracking-wider">Credit</th>
            <th className="pb-3 uppercase tracking-wider">{current ? "Status" : "Marks"}</th>
            <th className="pb-3 uppercase tracking-wider">Grade</th>
            <th className="pb-3 uppercase tracking-wider text-right">Grade Point</th>
            <th className="pb-3" />
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {courses.map((c) => (
            <React.Fragment key={c.code}>
              <tr className="hover:bg-slate-50/50 transition">
                <td className="py-3.5 font-bold text-slate-800">
                  {c.name} <span className="font-semibold text-slate-400">({c.code})</span>
                </td>
                <td className="py-3.5 text-slate-500 font-medium">{c.credit.toFixed(1)}</td>
                <td className="py-3.5">
                  {current ? (
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-blue-50 text-blue-700">
                      Enrolled
                    </span>
                  ) : (
                    <span className="text-slate-700 font-semibold">{c.marks} / 100</span>
                  )}
                </td>
                <td className="py-3.5 font-bold text-emerald-600">{c.grade}</td>
                <td className="py-3.5 text-right font-bold text-slate-800">{c.gradePoint}</td>
                <td className="py-3.5 pl-3 text-right">
                  <button
                    type="button"
                    onClick={() => setExpanded(expanded === c.code ? null : c.code)}
                    className="text-[11px] font-bold text-[#C69234] hover:underline cursor-pointer whitespace-nowrap"
                  >
                    {expanded === c.code ? "Hide breakdown" : "Component breakdown"}
                  </button>
                </td>
              </tr>
              {expanded === c.code && (
                <tr>
                  <td colSpan={6} className="bg-white">
                    <ComponentBreakdown course={c} />
                  </td>
                </tr>
              )}
            </React.Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function AcademicResultsView() {
  const [expandedSemesters, setExpandedSemesters] = useState<Record<string, boolean>>({
    "sem-8": true,
    "sem-7": true,
  });

  const toggleSemester = (id: string) =>
    setExpandedSemesters((prev) => ({ ...prev, [id]: !prev[id] }));

  const pastSemesters = [
    { id: "sem-6", name: "Semester 6", sub: "Completed · 15 Credits", gpa: "3.68" },
    { id: "sem-5", name: "Semester 5", sub: "Completed · 15 Credits", gpa: "3.68" },
    { id: "sem-4", name: "Semester 4", sub: "Completed · 15 Credits", gpa: "3.68" },
  ];

  return (
    <div className="w-full space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1E36] tracking-tight">
            Academic Results
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-500 font-medium">
            Official grade sheet, GPAs and transcript downloader portal · Grade scheme:
            Assignment 10 + Quiz 10 + Midterm 30 + Final 50 = 100
          </p>
        </div>
        <button
          type="button"
          onClick={() => alert("Generating official Alfa BK University academic transcript PDF...")}
          className="inline-flex items-center gap-2 rounded-xl bg-[#C69234] hover:bg-[#B87A1E] px-4 py-2.5 text-xs sm:text-sm font-bold text-white shadow-xs transition active:scale-95 cursor-pointer self-start sm:self-auto"
        >
          <Download className="w-4 h-4" />
          <span>Download Transcript</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs">
          <span className="text-[11px] font-bold text-slate-400 tracking-wider uppercase block">Cumulative GPA (CGPA)</span>
          <div className="mt-2 text-4xl font-black text-slate-900 tracking-tight">3.71</div>
          <span className="mt-2 block text-xs font-semibold text-emerald-600">Excellent Academic Standing</span>
        </div>
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs">
          <span className="text-[11px] font-bold text-slate-400 tracking-wider uppercase block">Completed Credits</span>
          <div className="mt-2 text-4xl font-black text-slate-900 tracking-tight">118 / 140</div>
          <span className="mt-2 block text-xs font-medium text-slate-500">84% of required program completed</span>
        </div>
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs">
          <span className="text-[11px] font-bold text-slate-400 tracking-wider uppercase block">Current Semester GPA</span>
          <div className="mt-2 text-4xl font-black text-slate-900 tracking-tight">3.82</div>
          <span className="mt-2 block text-xs font-semibold text-[#C69234]">Based on 6 active courses</span>
        </div>
      </div>

      <div className="space-y-4 pt-1">
        <div className="rounded-2xl border border-slate-200/80 bg-white overflow-hidden shadow-2xs">
          <button type="button" onClick={() => toggleSemester("sem-8")}
            className="w-full flex items-center justify-between p-5 text-left hover:bg-slate-50/50 transition cursor-pointer">
            <div>
              <h3 className="text-base font-bold text-slate-900">Semester 8 (Current Semester · Fall 2026)</h3>
              <p className="text-xs text-slate-400 mt-0.5">6 Courses · 18 Credits</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-amber-100/80 text-amber-800 border border-amber-200/60 px-3 py-1 text-xs font-bold">
                Active Semester
              </span>
              {expandedSemesters["sem-8"] ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
            </div>
          </button>
          {expandedSemesters["sem-8"] && (
            <div className="border-t border-slate-100 px-5 pb-5 pt-3">
              <ResultTable courses={currentSemesterResults} current />
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white overflow-hidden shadow-2xs">
          <button type="button" onClick={() => toggleSemester("sem-7")}
            className="w-full flex items-center justify-between p-5 text-left hover:bg-slate-50/50 transition cursor-pointer">
            <div>
              <h3 className="text-base font-bold text-slate-900">Semester 7 (Spring 2026)</h3>
              <p className="text-xs text-slate-400 mt-0.5">5 Courses · 15 Credits completed</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm font-bold text-slate-800">GPA: 3.82</span>
              {expandedSemesters["sem-7"] ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
            </div>
          </button>
          {expandedSemesters["sem-7"] && (
            <div className="border-t border-slate-100 p-5 pt-3">
              <ResultTable courses={previousSemesterResults} />
            </div>
          )}
        </div>

        {pastSemesters.map((sem) => (
          <div key={sem.id} className="rounded-2xl border border-slate-200/80 bg-white overflow-hidden shadow-2xs">
            <button type="button" onClick={() => toggleSemester(sem.id)}
              className="w-full flex items-center justify-between p-5 text-left hover:bg-slate-50/50 transition cursor-pointer">
              <div>
                <h3 className="text-base font-bold text-slate-900">{sem.name}</h3>
                <p className="text-xs text-slate-400 mt-0.5">{sem.sub}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-bold text-slate-800">GPA: {sem.gpa}</span>
                {expandedSemesters[sem.id] ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
              </div>
            </button>
            {expandedSemesters[sem.id] && (
              <div className="border-t border-slate-100 p-5 text-xs text-slate-500">
                Detailed course grades for {sem.name} are included in the official transcript.
                Use <strong className="text-slate-700">Download Transcript</strong> above to get the full grade sheet.
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
