"use client";

import React, { useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  SendHorizonal,
} from "lucide-react";
import {
  GRADE_SCHEME,
  GradeRow,
  INITIAL_GRADES,
  MarkKey,
  TEACHER_COURSES,
  courseByCode,
  courseLabel,
  gradeFor,
} from "./teacherData";

interface GradebookPanelProps {
  /** When set, the course selector is locked to this course (course-detail tab). */
  fixedCourseCode?: string;
  showHeading?: boolean;
}

type SubmissionState = "editing" | "submitted" | "returned" | "resubmitted";

export default function GradebookPanel({
  fixedCourseCode,
  showHeading = true,
}: GradebookPanelProps) {
  const [selectedCourseCode, setSelectedCourseCode] = useState(
    fixedCourseCode ?? "CSE-305"
  );
  const [grades, setGrades] = useState<Record<string, GradeRow[]>>(INITIAL_GRADES);
  // CSE-305 starts "returned by admin" so the Request Changes loop has a
  // visible teacher counterpart: read the comment, fix marks, resubmit.
  const [submissionState, setSubmissionState] = useState<Record<string, SubmissionState>>({
    "CSE-305": "returned",
  });
  const [notice, setNotice] = useState("");

  const course = courseByCode(selectedCourseCode);
  const rows = grades[selectedCourseCode] ?? [];
  const state: SubmissionState = submissionState[selectedCourseCode] ?? "editing";

  const updateMark = (studentId: string, key: MarkKey, raw: string, max: number) => {
    const value = Math.max(0, Math.min(max, Number(raw) || 0));
    setGrades((prev) => ({
      ...prev,
      [selectedCourseCode]: (prev[selectedCourseCode] ?? []).map((r) =>
        r.studentId === studentId ? { ...r, marks: { ...r.marks, [key]: value } } : r
      ),
    }));
    setNotice("");
  };

  const totalOf = (r: GradeRow) =>
    GRADE_SCHEME.reduce((sum, part) => sum + r.marks[part.key], 0);

  const handleSubmit = () => {
    const next: SubmissionState = state === "returned" ? "resubmitted" : "submitted";
    setSubmissionState((prev) => ({ ...prev, [selectedCourseCode]: next }));
    setNotice(
      next === "resubmitted"
        ? `Revised grades for ${selectedCourseCode} resubmitted to admin for approval.`
        : `Grades for ${selectedCourseCode} · ${course.section} submitted to admin for approval. Students see them after approval.`
    );
  };

  const handleExport = () => {
    const header =
      "Student,Student ID,Assignment (10),Quiz (10),Midterm (30),Final (50),Total (100),Grade,GPA";
    const lines = rows.map((r) => {
      const total = totalOf(r);
      const { grade, gpa } = gradeFor(total);
      return [
        r.name,
        r.studentId,
        r.marks.assignment,
        r.marks.quiz,
        r.marks.midterm,
        r.marks.final,
        total,
        grade,
        gpa.toFixed(2),
      ].join(",");
    });
    const blob = new Blob([[header, ...lines].join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${selectedCourseCode}-grades.csv`;
    a.click();
    URL.revokeObjectURL(url);
    setNotice(`Grade sheet exported as ${selectedCourseCode}-grades.csv (${rows.length} students).`);
  };

  const classAverage = rows.length
    ? Math.round(rows.reduce((sum, r) => sum + totalOf(r), 0) / rows.length)
    : 0;

  return (
    <div className="space-y-6">
      {showHeading && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Gradebook & Evaluation
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-slate-500">
              Enter marks, calculate GPA weights, and publish official grades
            </p>
          </div>
          <div className="flex items-center gap-2 self-start sm:self-auto">
            <button
              type="button"
              onClick={handleExport}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" /> Export CSV
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#C69234] hover:bg-[#B87A1E] px-4 py-2 text-xs font-bold text-white shadow-2xs transition cursor-pointer"
            >
              <SendHorizonal className="h-3.5 w-3.5" />
              {state === "returned" ? "Resubmit Grades" : "Submit Final Grades"}
            </button>
          </div>
        </div>
      )}

      {/* Returned-by-admin revision banner */}
      {state === "returned" && (
        <div className="rounded-2xl border border-amber-300 bg-amber-50 px-5 py-4 space-y-2">
          <div className="flex items-center gap-2 text-sm font-bold text-amber-900">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            Returned by Admin — changes requested for {selectedCourseCode}
          </div>
          <p className="text-xs text-amber-800 leading-relaxed">
            <strong>Admin comment (Oct 12, 2026):</strong> “Two students are within 1 mark of
            the next grade band. Please re-check the Midterm scripts for STU-2024-0453 and
            STU-2024-0455, confirm the Final marks against the signed mark sheet, then
            resubmit.”
          </p>
          <p className="text-[11px] text-amber-700">
            Edit the mark cells below — Total, Grade and GPA recalculate instantly — then use{" "}
            <strong>Resubmit Grades</strong>.
          </p>
        </div>
      )}

      {notice && (
        <div className="flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-800">
          <CheckCircle2 className="h-4 w-4 shrink-0" /> {notice}
        </div>
      )}

      <div className="rounded-2xl border border-slate-200/80 bg-white overflow-hidden shadow-2xs">
        <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {fixedCourseCode ? (
              <span className="text-xs font-bold text-slate-900">
                {courseLabel(course)} · {course.section} — Continuous Assessment
              </span>
            ) : (
              <select
                value={selectedCourseCode}
                onChange={(e) => {
                  setSelectedCourseCode(e.target.value);
                  setNotice("");
                }}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 focus:border-[#C69234] focus:outline-hidden"
                aria-label="Select course"
              >
                {TEACHER_COURSES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {courseLabel(c)} · {c.section}
                  </option>
                ))}
              </select>
            )}
            <span
              className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                state === "returned"
                  ? "bg-amber-100 text-amber-800"
                  : state === "submitted" || state === "resubmitted"
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-slate-100 text-slate-600"
              }`}
            >
              {state === "returned"
                ? "Returned by Admin"
                : state === "resubmitted"
                  ? "Resubmitted · Awaiting Approval"
                  : state === "submitted"
                    ? "Submitted · Awaiting Approval"
                    : "Draft · Not Submitted"}
            </span>
          </div>
          <span className="text-xs text-slate-400">
            Total Enrolled: {course.enrolled} Students · Showing {rows.length} · Class average:{" "}
            {classAverage}/100
          </span>
        </div>

        <p className="px-4 py-2.5 bg-slate-50 border-b border-slate-100 text-[11px] text-slate-500">
          Grading scheme: Assignment /10 + Quiz /10 + Midterm /30 + Final /50 = /100. Grade
          bands: A+ 80+ (4.00) · A 75+ (3.75) · A- 70+ (3.50) · B+ 65+ (3.25) · B 60+ (3.00) ·
          B- 55+ (2.75) · C+ 50+ (2.50) · C 45+ (2.25) · D 40+ (2.00) · F below 40 (0.00).
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold uppercase tracking-wider text-[10px]">
              <tr>
                <th className="py-3 px-4">Student</th>
                <th className="py-3 px-4">Student ID</th>
                {GRADE_SCHEME.map((part) => (
                  <th key={part.key} className="py-3 px-4 text-center">
                    {part.label} ({part.max})
                  </th>
                ))}
                <th className="py-3 px-4 text-center">Total (100)</th>
                <th className="py-3 px-4 text-center">Grade</th>
                <th className="py-3 px-4 text-center">GPA</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((r) => {
                const total = totalOf(r);
                const { grade, gpa } = gradeFor(total);
                return (
                  <tr key={r.studentId} className="hover:bg-slate-50/50">
                    <td className="py-3 px-4 font-bold text-slate-900">{r.name}</td>
                    <td className="py-3 px-4 text-slate-500">{r.studentId}</td>
                    {GRADE_SCHEME.map((part) => (
                      <td key={part.key} className="py-2 px-2 text-center">
                        <input
                          type="number"
                          min={0}
                          max={part.max}
                          value={r.marks[part.key]}
                          onChange={(e) =>
                            updateMark(r.studentId, part.key, e.target.value, part.max)
                          }
                          aria-label={`${part.label} mark for ${r.name} (out of ${part.max})`}
                          className="w-16 rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-center text-xs font-semibold text-slate-800 focus:border-[#C69234] focus:ring-1 focus:ring-[#C69234] focus:outline-hidden"
                        />
                      </td>
                    ))}
                    <td className="py-3 px-4 text-center font-extrabold text-[#0B1E36]">
                      {total}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span
                        className={`rounded-md px-2.5 py-0.5 text-xs font-bold ${
                          grade === "F"
                            ? "bg-red-50 text-red-700"
                            : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        {grade}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center font-semibold text-slate-700">
                      {gpa.toFixed(2)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {!showHeading && (
          <div className="p-4 border-t border-slate-100 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={handleExport}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" /> Export CSV
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#C69234] hover:bg-[#B87A1E] px-4 py-2 text-xs font-bold text-white shadow-2xs transition cursor-pointer"
            >
              <SendHorizonal className="h-3.5 w-3.5" />
              {state === "returned" ? "Resubmit Grades" : "Submit Final Grades"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
