"use client";

import React, { useState } from "react";
import { Calendar, CheckCircle2, Paperclip } from "lucide-react";
import {
  AssignmentStatus,
  TEACHER_COURSES,
  courseByCode,
  courseLabel,
} from "./teacherData";

interface CreateAssignmentFormProps {
  onSuccess?: () => void;
  onCancel?: () => void;
}

const inputCls =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-slate-800 focus:border-[#0B1E36] focus:outline-hidden";
const labelCls = "block text-xs font-semibold text-slate-700 mb-1.5";

export default function CreateAssignmentForm({ onSuccess, onCancel }: CreateAssignmentFormProps) {
  const [courseCode, setCourseCode] = useState("CSE-305");
  const [title, setTitle] = useState(
    "Assignment 04: Normalization and Functional Dependencies Practice"
  );
  const [instructions, setInstructions] = useState(
    "Please solve the 5 normalization problems attached. Your solution must include: functional dependency step tracing, minimal keys proof, and step-by-step 3NF synthesis."
  );
  const [deadline, setDeadline] = useState("2026-10-15T23:59");
  const [totalMarks, setTotalMarks] = useState("20");
  const [status, setStatus] = useState<AssignmentStatus>("Active");
  const [allowLate, setAllowLate] = useState(true);
  const [attachmentName, setAttachmentName] = useState("");
  const [formatPdf, setFormatPdf] = useState(true);
  const [formatDocx, setFormatDocx] = useState(false);
  const [formatZip, setFormatZip] = useState(false);
  const [published, setPublished] = useState(false);

  const course = courseByCode(courseCode);
  const formats = [
    formatPdf && ".PDF",
    formatDocx && ".DOCX",
    formatZip && ".ZIP",
  ].filter(Boolean) as string[];
  const deadlineLabel = new Date(deadline).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });

  const save = (nextStatus: AssignmentStatus) => {
    setStatus(nextStatus);
    setPublished(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    save(status);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Create New Assignment
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-slate-500">
          Set grades, formats, deadlines, and requirements
        </p>
      </div>

      <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-xs">
        {published ? (
          <div className="py-8">
            <div className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mb-4">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                Assignment {status === "Draft" ? "Saved as Draft" : status === "Closed" ? "Saved as Closed" : "Published Successfully"}!
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                {status === "Active"
                  ? `Enrolled students of ${courseLabel(course)} · ${course.section} can now see and submit it.`
                  : status === "Draft"
                    ? "Students cannot see it until you set the status to Active from the Assignments page."
                    : "Submissions are closed for this assignment."}
              </p>
            </div>
            {/* Receiving surface: every form field, as saved */}
            <dl className="mx-auto mt-6 max-w-lg space-y-2 rounded-2xl bg-slate-50 border border-slate-100 p-5 text-xs">
              {[
                ["Course", `${courseLabel(course)} · ${course.section}`],
                ["Title", title],
                ["Instructions", instructions],
                ["Deadline", deadlineLabel],
                ["Total marks", totalMarks],
                ["Status", status],
                ["Accepted formats", formats.join(", ") || ".PDF"],
                ["Late submissions", allowLate ? "Allowed (marked Late)" : "Not allowed"],
                ["Attachment", attachmentName || "None"],
              ].map(([k, v]) => (
                <div key={k} className="flex items-start justify-between gap-4">
                  <dt className="font-semibold text-slate-500 shrink-0">{k}</dt>
                  <dd className="font-medium text-slate-800 text-right">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 flex justify-center gap-3">
              <button
                type="button"
                onClick={() => setPublished(false)}
                className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition cursor-pointer"
              >
                Edit Again
              </button>
              <button
                type="button"
                onClick={onSuccess}
                className="rounded-xl bg-[#C69234] hover:bg-[#B87A1E] px-6 py-2.5 text-xs font-bold text-white shadow-sm transition active:scale-95 cursor-pointer"
              >
                Go to Course
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Assign to Course</label>
                <select value={courseCode} onChange={(e) => setCourseCode(e.target.value)} className={inputCls}>
                  {TEACHER_COURSES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {courseLabel(c)} · {c.section}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelCls}>Status / Publish State</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as AssignmentStatus)}
                  className={inputCls}
                >
                  <option value="Draft">Draft (hidden from students)</option>
                  <option value="Active">Active (accepting submissions)</option>
                  <option value="Closed">Closed (submissions closed)</option>
                </select>
              </div>
            </div>

            <div>
              <label className={labelCls}>Assignment Title</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter assignment title..."
                className={inputCls}
              />
            </div>

            <div>
              <label className={labelCls}>Detailed Instructions (Supports Markdown/Plaintext)</label>
              <textarea
                rows={4}
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
                placeholder="Write instructions, grading rubrics, questions..."
                className={inputCls}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Deadline Date</label>
                <div className="relative">
                  <input
                    type="datetime-local"
                    required
                    value={deadline}
                    onChange={(e) => setDeadline(e.target.value)}
                    className={`${inputCls} pr-10`}
                  />
                  <Calendar className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                </div>
              </div>
              <div>
                <label className={labelCls}>Total Marks</label>
                <input
                  type="number"
                  min={1}
                  max={100}
                  value={totalMarks}
                  onChange={(e) => setTotalMarks(e.target.value)}
                  className={inputCls}
                />
              </div>
            </div>

            <div>
              <label className={labelCls}>Attach Problem Sheet (optional)</label>
              <label className="flex items-center gap-3 border-2 border-dashed border-slate-200 hover:border-[#C69234] rounded-2xl px-4 py-3.5 cursor-pointer bg-slate-50/60 transition">
                <Paperclip className="w-5 h-5 text-slate-400 shrink-0" />
                <span className="text-xs text-slate-600 font-medium break-all">
                  {attachmentName || "Choose a file — its name is shown on the assignment card"}
                </span>
                <input
                  type="file"
                  className="hidden"
                  onChange={(e) => setAttachmentName(e.target.files?.[0]?.name ?? "")}
                />
              </label>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-2">
                Submission Format Allowed
              </label>
              <div className="flex flex-wrap items-center gap-6 text-xs text-slate-700">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={formatPdf} onChange={(e) => setFormatPdf(e.target.checked)} className="h-4 w-4 rounded accent-[#C69234]" />
                  <span>PDF Document</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={formatDocx} onChange={(e) => setFormatDocx(e.target.checked)} className="h-4 w-4 rounded accent-[#C69234]" />
                  <span>Word Doc (DOCX)</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={formatZip} onChange={(e) => setFormatZip(e.target.checked)} className="h-4 w-4 rounded accent-[#C69234]" />
                  <span>ZIP/Source Code File</span>
                </label>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-100">
              <div>
                <span className="block text-xs font-semibold text-slate-800">
                  Allow Late Submissions
                </span>
                <span className="text-[11px] text-slate-400">
                  Enables submission past deadline; marked late on grader panel
                </span>
              </div>
              <button
                type="button"
                onClick={() => setAllowLate(!allowLate)}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-hidden ${
                  allowLate ? "bg-[#C69234]" : "bg-slate-200"
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
                    allowLate ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3">
              <button
                type="button"
                onClick={onCancel}
                className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => save("Draft")}
                className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition cursor-pointer"
              >
                Save as Draft
              </button>
              <button
                type="submit"
                className="rounded-xl bg-[#C69234] hover:bg-[#B87A1E] px-6 py-2.5 text-xs font-bold text-white shadow-sm transition active:scale-95 cursor-pointer"
              >
                {status === "Draft" ? "Save Draft" : status === "Closed" ? "Save as Closed" : "Publish Assignment"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
