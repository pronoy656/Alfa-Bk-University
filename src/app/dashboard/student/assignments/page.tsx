"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Clock, Upload, Eye, CheckCircle2 } from "lucide-react";
import {
  studentAssignments,
  type StudentAssignment,
} from "@/components/dashboard/student-dashboard/studentMockData";
import {
  AssignmentDetailModal,
  AssignmentSubmitModal,
  AssignmentFeedbackModal,
} from "@/components/dashboard/student-dashboard/AssignmentModals";

export default function StudentAssignmentsPage() {
  const [assignments, setAssignments] = useState<StudentAssignment[]>(studentAssignments);
  const [detail, setDetail] = useState<StudentAssignment | null>(null);
  const [submitting, setSubmitting] = useState<StudentAssignment | null>(null);
  const [feedback, setFeedback] = useState<StudentAssignment | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const handleSubmitted = (
    a: StudentAssignment, file: string | null, text: string, comments: string
  ) => {
    setAssignments((prev) =>
      prev.map((x) =>
        x.id === a.id
          ? {
              ...x,
              status: "submitted" as const,
              statusLabel: "Submitted · Evaluation Pending",
              submittedFile: file ?? x.submittedFile,
              submittedText: text || x.submittedText,
              studentComments: comments,
            }
          : x
      )
    );
    setSubmitting(null);
    setDetail(null);
    setNotice(`"${a.title}" submitted successfully. Your instructor will review it before grading.`);
  };

  return (
    <div className="w-full space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1E36] tracking-tight">
            Assignments & Submissions
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-500 font-medium">
            Track coursework deadlines, submit homework solutions, and review evaluation feedback
          </p>
        </div>
        <Link href="/dashboard/student"
          className="text-xs font-bold text-[#C69234] hover:underline self-start sm:self-auto">
          ← Back to Overview
        </Link>
      </div>

      {notice && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center gap-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <p className="text-xs font-semibold">{notice}</p>
        </div>
      )}

      <div className="space-y-4">
        {assignments.map((a) => (
          <div key={a.id}
            className="w-full bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs hover:border-slate-300 transition flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="space-y-2 flex-1">
              <span className="text-[11px] font-bold text-[#C69234] uppercase tracking-wider block">
                {a.courseTitle} ({a.courseCode}) · {a.totalMarks} marks · {a.submissionType}
              </span>
              <button type="button" onClick={() => setDetail(a)} className="text-left cursor-pointer">
                <h2 className="text-base font-bold text-slate-900 leading-snug hover:text-[#C69234] transition">
                  {a.title}
                </h2>
              </button>
              <p className="text-xs text-slate-500 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                <span>Due {a.dueDate}, {a.dueTime} · {a.instructor}</span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <span className={`text-xs font-bold px-3 py-1.5 rounded-full ${
                a.status === "graded"
                  ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                  : a.status === "submitted"
                  ? "bg-blue-50 text-blue-800 border border-blue-200"
                  : "bg-amber-50 text-amber-800 border border-amber-200"
              }`}>
                {a.statusLabel}
              </span>

              <button type="button" onClick={() => setDetail(a)}
                className="px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold transition cursor-pointer flex items-center gap-1.5">
                <Eye className="w-3.5 h-3.5" /> Details
              </button>

              {a.status === "graded" ? (
                <button type="button" onClick={() => setFeedback(a)}
                  className="px-4 py-2 rounded-xl bg-[#0B1E36] hover:bg-[#162D4E] text-white text-xs font-bold transition cursor-pointer">
                  View Feedback
                </button>
              ) : a.status === "pending" ? (
                <button type="button" onClick={() => setSubmitting(a)}
                  className="px-5 py-2 rounded-xl bg-[#C69234] hover:bg-[#B87A1E] text-white text-xs font-bold transition active:scale-95 cursor-pointer shadow-2xs flex items-center gap-1.5">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Submit Task</span>
                </button>
              ) : null}
            </div>
          </div>
        ))}
      </div>

      {detail && (
        <AssignmentDetailModal
          assignment={detail}
          onClose={() => setDetail(null)}
          onSubmit={(a) => setSubmitting(a)}
          onFeedback={(a) => { setDetail(null); setFeedback(a); }}
        />
      )}
      {submitting && (
        <AssignmentSubmitModal
          assignment={submitting}
          onClose={() => setSubmitting(null)}
          onSubmitted={handleSubmitted}
        />
      )}
      {feedback && (
        <AssignmentFeedbackModal assignment={feedback} onClose={() => setFeedback(null)} />
      )}
    </div>
  );
}
