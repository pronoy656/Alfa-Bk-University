"use client";

import React, { useState } from "react";
import {
  Clock, FileText, Download, Upload, X, CheckCircle2, User, Award, Calendar,
} from "lucide-react";
import type { StudentAssignment } from "./studentMockData";

function ModalShell({
  title, badge, onClose, children, footer,
}: {
  title: string; badge: string; onClose: () => void;
  children: React.ReactNode; footer?: React.ReactNode;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white shadow-2xl border border-slate-100">
        <div className="bg-[#0B1E36] p-6 text-white relative">
          <button type="button" onClick={onClose} aria-label="Close"
            className="absolute top-5 right-5 flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-slate-300 hover:bg-white/20 hover:text-white transition cursor-pointer">
            <X className="h-4 w-4" />
          </button>
          <span className="text-[10px] font-bold tracking-widest text-[#D5A754] uppercase">{badge}</span>
          <h3 className="mt-1 text-lg font-bold leading-snug text-white pr-8">{title}</h3>
        </div>
        <div className="p-6 space-y-4">{children}</div>
        {footer && (
          <div className="px-6 pb-6 flex items-center justify-end gap-3">{footer}</div>
        )}
      </div>
    </div>
  );
}

const metaRow = (label: string, value: React.ReactNode) => (
  <div className="flex items-start justify-between gap-4 py-2 border-b border-slate-100 last:border-0 text-xs">
    <span className="font-semibold text-slate-400 uppercase tracking-wide text-[10px] pt-0.5">{label}</span>
    <span className="font-semibold text-slate-800 text-right">{value}</span>
  </div>
);

export function AssignmentDetailModal({
  assignment, onClose, onSubmit, onFeedback,
}: {
  assignment: StudentAssignment;
  onClose: () => void;
  onSubmit: (a: StudentAssignment) => void;
  onFeedback: (a: StudentAssignment) => void;
}) {
  return (
    <ModalShell
      badge={`${assignment.courseTitle} (${assignment.courseCode})`}
      title={assignment.title}
      onClose={onClose}
      footer={
        <>
          <button type="button" onClick={onClose}
            className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 text-xs font-bold hover:bg-slate-50 cursor-pointer">
            Close
          </button>
          {assignment.status === "graded" ? (
            <button type="button" onClick={() => onFeedback(assignment)}
              className="px-5 py-2.5 rounded-xl bg-[#0B1E36] hover:bg-[#162D4E] text-white text-xs font-bold cursor-pointer">
              View Feedback
            </button>
          ) : assignment.status === "pending" ? (
            <button type="button" onClick={() => onSubmit(assignment)}
              className="px-5 py-2.5 rounded-xl bg-[#C69234] hover:bg-[#B87A1E] text-white text-xs font-bold cursor-pointer flex items-center gap-1.5">
              <Upload className="w-3.5 h-3.5" /> Submit Task
            </button>
          ) : null}
        </>
      }
    >
      <div>
        {metaRow("Instructor", assignment.instructor)}
        {metaRow("Due Date & Time", `${assignment.dueDate}, ${assignment.dueTime}`)}
        {metaRow("Total Marks", `${assignment.totalMarks} marks`)}
        {metaRow("Submission Type", assignment.submissionType)}
        {metaRow("Status", assignment.statusLabel)}
        {metaRow("Late Policy", assignment.latePolicy)}
      </div>
      <div>
        <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wide mb-1.5">Instructions</h4>
        <p className="text-sm text-slate-600 leading-relaxed">{assignment.instructions}</p>
      </div>
      {assignment.referenceFile && (
        <div className="flex items-center justify-between gap-3 p-4 rounded-2xl border border-slate-100 bg-slate-50/60">
          <div className="flex items-center gap-3 min-w-0">
            <FileText className="w-5 h-5 text-[#C69234] shrink-0" />
            <div className="min-w-0">
              <p className="text-xs font-bold text-slate-900 truncate">{assignment.referenceFile.name}</p>
              <p className="text-[11px] text-slate-400">Reference file · {assignment.referenceFile.size}</p>
            </div>
          </div>
          <button type="button" onClick={() => alert(`Downloading: ${assignment.referenceFile!.name}`)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 cursor-pointer shrink-0">
            <Download className="w-3.5 h-3.5" /> Download
          </button>
        </div>
      )}
    </ModalShell>
  );
}

export function AssignmentSubmitModal({
  assignment, onClose, onSubmitted,
}: {
  assignment: StudentAssignment;
  onClose: () => void;
  onSubmitted: (a: StudentAssignment, file: string | null, text: string, comments: string) => void;
}) {
  const [fileName, setFileName] = useState<string | null>(null);
  const [text, setText] = useState("");
  const [comments, setComments] = useState("");
  const [error, setError] = useState("");
  const needsFile = assignment.submissionType === "File Upload" || assignment.submissionType === "Both";
  const needsText = assignment.submissionType === "Text Entry" || assignment.submissionType === "Both";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (needsFile && !fileName) { setError("Please attach your solution file before submitting."); return; }
    if (needsText && !text.trim()) { setError("Please write your text entry before submitting."); return; }
    onSubmitted(assignment, fileName, text.trim(), comments.trim());
  };

  return (
    <ModalShell
      badge={`Submit · ${assignment.courseCode} · ${assignment.submissionType}`}
      title={assignment.title}
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <p className="text-xs text-slate-500 flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5 text-slate-400" />
          Due {assignment.dueDate}, {assignment.dueTime} · {assignment.totalMarks} marks · {assignment.latePolicy}
        </p>

        {needsFile && (
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Upload Solution File (.pdf or .zip) <span className="text-red-500">*</span>
            </label>
            <label className="block border-2 border-dashed border-slate-200 hover:border-[#C69234] rounded-2xl p-6 text-center cursor-pointer bg-slate-50/60 transition">
              <input
                type="file"
                className="hidden"
                onChange={(e) => setFileName(e.target.files?.[0]?.name ?? null)}
              />
              <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
              {fileName ? (
                <span className="text-xs font-bold text-emerald-600 flex items-center justify-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> {fileName} (Ready to submit)
                </span>
              ) : (
                <>
                  <span className="block text-xs font-semibold text-slate-700">Click to attach solution file</span>
                  <span className="block text-[10px] text-slate-400 mt-1">Maximum size 25MB</span>
                </>
              )}
            </label>
          </div>
        )}

        {needsText && (
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Text Entry <span className="text-red-500">*</span>
            </label>
            <textarea
              rows={6}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Write your answer / summary here…"
              className="w-full rounded-xl border border-slate-200 bg-white p-3 text-xs text-slate-800 focus:outline-hidden focus:border-[#C69234] resize-none"
            />
          </div>
        )}

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
            Student Notes / Comments (Optional)
          </label>
          <textarea
            rows={2}
            value={comments}
            onChange={(e) => setComments(e.target.value)}
            placeholder="Add any notes for your instructor…"
            className="w-full rounded-xl border border-slate-200 bg-white p-3 text-xs text-slate-800 focus:outline-hidden focus:border-[#C69234] resize-none"
          />
        </div>

        {error && <p className="text-xs font-semibold text-red-600">{error}</p>}

        <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-100">
          <button type="button" onClick={onClose}
            className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 text-xs font-bold hover:bg-slate-50 cursor-pointer">
            Cancel
          </button>
          <button type="submit"
            className="px-5 py-2.5 rounded-xl bg-[#C69234] hover:bg-[#B87A1E] text-white text-xs font-bold cursor-pointer">
            Confirm & Submit
          </button>
        </div>
      </form>
    </ModalShell>
  );
}

export function AssignmentFeedbackModal({
  assignment, onClose,
}: {
  assignment: StudentAssignment;
  onClose: () => void;
}) {
  return (
    <ModalShell
      badge={`Feedback · ${assignment.courseTitle} (${assignment.courseCode})`}
      title={assignment.title}
      onClose={onClose}
      footer={
        <button type="button" onClick={onClose}
          className="px-5 py-2.5 rounded-xl bg-[#0B1E36] hover:bg-[#162D4E] text-white text-xs font-bold cursor-pointer">
          Close
        </button>
      }
    >
      <div className="flex items-center gap-4 p-4 rounded-2xl bg-emerald-50 border border-emerald-200">
        <Award className="w-8 h-8 text-emerald-600 shrink-0" />
        <div>
          <p className="text-lg font-black text-slate-900">{assignment.score ?? "—"} <span className="text-xs font-semibold text-slate-500">/ {assignment.totalMarks} marks</span></p>
          <p className="text-[11px] text-slate-500 flex items-center gap-1">
            <Calendar className="w-3 h-3" /> Graded on {assignment.gradedDate ?? "—"} by {assignment.instructor}
          </p>
        </div>
      </div>

      <div>
        <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wide mb-1.5 flex items-center gap-1.5">
          <User className="w-3.5 h-3.5 text-[#C69234]" /> Teacher Feedback
        </h4>
        <p className="text-sm text-slate-600 leading-relaxed">{assignment.feedback ?? "No feedback provided yet."}</p>
      </div>

      <div className="space-y-2">
        <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wide">Your Submission</h4>
        {assignment.submittedFile && (
          <div className="flex items-center justify-between gap-3 p-3.5 rounded-2xl border border-slate-100 bg-slate-50/60">
            <span className="flex items-center gap-2 text-xs font-bold text-slate-800 min-w-0">
              <FileText className="w-4 h-4 text-[#C69234] shrink-0" />
              <span className="truncate">{assignment.submittedFile}</span>
            </span>
            <button type="button" onClick={() => alert(`Downloading: ${assignment.submittedFile}`)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-[11px] font-bold text-slate-700 cursor-pointer shrink-0">
              <Download className="w-3 h-3" /> Download
            </button>
          </div>
        )}
        {assignment.submittedText && (
          <p className="text-xs text-slate-600 leading-relaxed p-3.5 rounded-2xl border border-slate-100 bg-slate-50/60 whitespace-pre-wrap">
            {assignment.submittedText}
          </p>
        )}
        {assignment.studentComments && (
          <p className="text-xs text-slate-500">
            <span className="font-bold text-slate-700">Your comments:</span> {assignment.studentComments}
          </p>
        )}
      </div>
    </ModalShell>
  );
}
