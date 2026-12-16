"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Download,
  FileText,
  MessageSquare,
  Save,
} from "lucide-react";
import { Submission, TeacherAssignmentLocal } from "./teacherData";

interface AssignmentSubmissionsProps {
  assignment: TeacherAssignmentLocal;
  submissions: Submission[];
  onBack: () => void;
  onGradeSubmission: (submissionId: string, grade: number, feedback: string) => void;
}

export default function AssignmentSubmissions({
  assignment,
  submissions,
  onBack,
  onGradeSubmission,
}: AssignmentSubmissionsProps) {
  const [selectedId, setSelectedId] = useState<string | null>(
    submissions[0]?.id ?? null
  );
  const [gradeInput, setGradeInput] = useState("");
  const [feedbackInput, setFeedbackInput] = useState("");
  const [savedNote, setSavedNote] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "Submitted" | "Graded">("all");

  const selected = submissions.find((s) => s.id === selectedId) ?? null;
  const gradedCount = submissions.filter((s) => s.status === "Graded").length;

  const visible = useMemo(
    () =>
      statusFilter === "all"
        ? submissions
        : submissions.filter((s) => s.status === statusFilter),
    [submissions, statusFilter]
  );

  const openSubmission = (sub: Submission) => {
    setSelectedId(sub.id);
    setGradeInput(sub.grade !== undefined ? String(sub.grade) : "");
    setFeedbackInput(sub.feedback ?? "");
    setSavedNote("");
  };

  const handleSaveGrade = () => {
    if (!selected) return;
    const grade = Math.max(
      0,
      Math.min(assignment.totalMarks, Number(gradeInput) || 0)
    );
    onGradeSubmission(selected.id, grade, feedbackInput.trim());
    setGradeInput(String(grade));
    setSavedNote(
      `Grade saved for ${selected.studentName}: ${grade}/${assignment.totalMarks}. Status is now Graded.`
    );
  };

  const handleExportCsv = () => {
    const header = "Student,Student ID,Submitted At,File,Late,Status,Grade,Feedback";
    const lines = submissions.map((s) =>
      [
        s.studentName,
        s.studentId,
        s.submittedAt,
        s.fileName,
        s.late ? "Late" : "On time",
        s.status,
        s.grade !== undefined ? `${s.grade}/${assignment.totalMarks}` : "",
        (s.feedback ?? "").replaceAll(",", ";"),
      ].join(",")
    );
    const blob = new Blob([[header, ...lines].join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${assignment.courseCode}-submissions.csv`;
    a.click();
    URL.revokeObjectURL(url);
    setSavedNote(`Submissions list exported as ${assignment.courseCode}-submissions.csv.`);
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div>
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 transition cursor-pointer mb-2"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Assignments
          </button>
          <h2 className="text-xl font-bold tracking-tight text-slate-900">
            Submissions — {assignment.title}
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-slate-500">
            {assignment.courseCode} · {assignment.course} · {assignment.section} · Due{" "}
            {assignment.dueDate} · {assignment.totalMarks} marks · Status:{" "}
            <strong className="text-slate-700">{assignment.status}</strong>
          </p>
        </div>
        <button
          type="button"
          onClick={handleExportCsv}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer self-start"
        >
          <Download className="h-3.5 w-3.5" /> Export Submissions CSV
        </button>
      </div>

      {/* Summary strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs">
          <span className="text-[11px] font-medium text-slate-500">Submitted</span>
          <div className="mt-1 text-2xl font-extrabold text-slate-900">
            {assignment.submittedCount}/{assignment.totalStudents}
          </div>
          <span className="text-[10px] text-slate-400">Showing {submissions.length} recent submissions below</span>
        </div>
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs">
          <span className="text-[11px] font-medium text-slate-500">Graded (shown)</span>
          <div className="mt-1 text-2xl font-extrabold text-emerald-600">{gradedCount}</div>
          <span className="text-[10px] text-slate-400">Grade + feedback saved</span>
        </div>
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs">
          <span className="text-[11px] font-medium text-slate-500">Awaiting Grade (shown)</span>
          <div className="mt-1 text-2xl font-extrabold text-[#C69234]">
            {submissions.length - gradedCount}
          </div>
          <span className="text-[10px] text-slate-400">Needs evaluation</span>
        </div>
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs">
          <span className="text-[11px] font-medium text-slate-500">Late (shown)</span>
          <div className="mt-1 text-2xl font-extrabold text-red-500">
            {submissions.filter((s) => s.late).length}
          </div>
          <span className="text-[10px] text-slate-400">
            Late submissions {assignment.allowLate ? "allowed" : "not allowed"}
          </span>
        </div>
      </div>

      {savedNote && (
        <div className="flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-800">
          <CheckCircle2 className="h-4 w-4 shrink-0" /> {savedNote}
        </div>
      )}

      {/* Status filter */}
      <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl w-fit">
        {(["all", "Submitted", "Graded"] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setStatusFilter(tab)}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
              statusFilter === tab
                ? "bg-white text-slate-900 shadow-2xs"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            {tab === "all" ? "All" : tab === "Submitted" ? "Awaiting Grade" : "Graded"}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Submissions list */}
        <div className="lg:col-span-7 rounded-2xl border border-slate-200/80 bg-white overflow-hidden shadow-2xs">
          {visible.length === 0 ? (
            <div className="p-10 text-center">
              <FileText className="w-9 h-9 mx-auto text-slate-300 mb-2" />
              <p className="text-sm font-semibold text-slate-700">No submissions here yet</p>
              <p className="text-xs text-slate-400 mt-1">
                {assignment.status === "Draft"
                  ? "This assignment is still a Draft. Set it to Active to accept submissions."
                  : "Student submissions will appear here as they arrive."}
              </p>
            </div>
          ) : (
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="py-3 px-4">Student</th>
                  <th className="py-3 px-4 hidden sm:table-cell">Submitted</th>
                  <th className="py-3 px-4 hidden md:table-cell">File</th>
                  <th className="py-3 px-4 text-center">Status</th>
                  <th className="py-3 px-4 text-right">Review</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {visible.map((sub) => (
                  <tr
                    key={sub.id}
                    className={`hover:bg-slate-50/60 ${selectedId === sub.id ? "bg-amber-50/50" : ""}`}
                  >
                    <td className="py-3 px-4">
                      <span className="font-bold text-slate-900 block">{sub.studentName}</span>
                      <span className="text-slate-400">{sub.studentId}</span>
                      {sub.late && (
                        <span className="ml-2 rounded-full bg-red-50 border border-red-200 text-red-600 px-2 py-0.5 text-[10px] font-bold">
                          Late
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-slate-500 hidden sm:table-cell">{sub.submittedAt}</td>
                    <td className="py-3 px-4 text-slate-500 hidden md:table-cell">
                      <span className="inline-flex items-center gap-1.5">
                        <FileText className="h-3.5 w-3.5 text-slate-400" />
                        {sub.fileName}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                          sub.status === "Graded"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        {sub.status}
                        {sub.status === "Graded" && sub.grade !== undefined
                          ? ` · ${sub.grade}/${assignment.totalMarks}`
                          : ""}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => openSubmission(sub)}
                        className="font-bold text-[#0B1E36] hover:underline cursor-pointer"
                      >
                        {sub.status === "Graded" ? "View / Edit Grade" : "Review & Grade"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Submission detail + grading */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs space-y-4">
          {selected ? (
            <>
              <div>
                <h3 className="text-sm font-bold text-slate-900">Submission Detail</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {selected.studentName} · {selected.studentId}
                </p>
              </div>
              <dl className="space-y-2.5 text-xs">
                <div className="flex items-start justify-between gap-3">
                  <dt className="text-slate-400 font-medium flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" /> Submitted at
                  </dt>
                  <dd className="font-semibold text-slate-800 text-right">
                    {selected.submittedAt}
                    {selected.late && (
                      <span className="ml-2 rounded-full bg-red-50 border border-red-200 text-red-600 px-2 py-0.5 text-[10px] font-bold">
                        Late
                      </span>
                    )}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <dt className="text-slate-400 font-medium flex items-center gap-1.5">
                    <FileText className="h-3.5 w-3.5" /> Submitted file
                  </dt>
                  <dd className="font-semibold text-slate-800 text-right break-all">{selected.fileName}</dd>
                </div>
                <div>
                  <dt className="text-slate-400 font-medium flex items-center gap-1.5 mb-1">
                    <MessageSquare className="h-3.5 w-3.5" /> Student comments
                  </dt>
                  <dd className="rounded-xl bg-slate-50 border border-slate-100 px-3 py-2 text-slate-600">
                    {selected.comments || "No comments from the student."}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-slate-400 font-medium">Status</dt>
                  <dd>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                        selected.status === "Graded"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-amber-50 text-amber-700"
                      }`}
                    >
                      {selected.status}
                    </span>
                  </dd>
                </div>
              </dl>

              <div className="border-t border-slate-100 pt-4 space-y-3">
                <h4 className="text-xs font-bold text-slate-900">Grade & Feedback</h4>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Grade (out of {assignment.totalMarks})
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={assignment.totalMarks}
                    value={gradeInput}
                    onChange={(e) => setGradeInput(e.target.value)}
                    placeholder={`0–${assignment.totalMarks}`}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-slate-800 focus:border-[#C69234] focus:ring-1 focus:ring-[#C69234] focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Feedback for student
                  </label>
                  <textarea
                    rows={3}
                    value={feedbackInput}
                    onChange={(e) => setFeedbackInput(e.target.value)}
                    placeholder="What was done well, what to improve..."
                    className="w-full rounded-xl border border-slate-200 bg-white p-3 text-xs text-slate-800 focus:border-[#C69234] focus:ring-1 focus:ring-[#C69234] focus:outline-hidden resize-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleSaveGrade}
                  disabled={gradeInput === ""}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#C69234] hover:bg-[#B87A1E] disabled:opacity-50 disabled:cursor-not-allowed px-4 py-2.5 text-xs font-bold text-white shadow-2xs transition active:scale-95 cursor-pointer"
                >
                  <Save className="h-3.5 w-3.5" />
                  {selected.status === "Graded" ? "Update Grade" : "Save Grade"}
                </button>
                {selected.status === "Graded" && selected.feedback && (
                  <p className="text-[11px] text-slate-400">
                    Saved feedback shown to the student: “{selected.feedback}”
                  </p>
                )}
              </div>
            </>
          ) : (
            <div className="py-10 text-center">
              <FileText className="w-9 h-9 mx-auto text-slate-300 mb-2" />
              <p className="text-sm font-semibold text-slate-700">No submission selected</p>
              <p className="text-xs text-slate-400 mt-1">
                Pick a submission from the list to view its file, comments and grading form.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
