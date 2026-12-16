"use client";

import React, { useState } from "react";
import { CheckCircle2, Paperclip, Calendar } from "lucide-react";
import { DashboardModal, DashboardButton, DashboardInput } from "@/components/shared";
import {
  AssignmentStatus,
  TEACHER_COURSES,
  TeacherAssignmentLocal,
  courseByCode,
  courseLabel,
} from "./teacherData";

interface CreateAssignmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  /** When set, the modal edits this assignment instead of creating one. */
  initialAssignment?: TeacherAssignmentLocal | null;
  defaultCourseCode?: string;
  onAssignmentSaved?: (assignment: TeacherAssignmentLocal) => void;
}

const STATUSES: AssignmentStatus[] = ["Draft", "Active", "Closed"];
const selectCls =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-slate-800 font-medium focus:border-[#C69234] focus:ring-1 focus:ring-[#C69234] focus:outline-hidden";
const labelCls = "block text-xs font-bold text-slate-700 mb-1.5";

export default function CreateAssignmentModal({
  isOpen,
  onClose,
  initialAssignment,
  defaultCourseCode,
  onAssignmentSaved,
}: CreateAssignmentModalProps) {
  const isEditing = !!initialAssignment;
  const [courseCode, setCourseCode] = useState("CSE-305");
  const [title, setTitle] = useState("");
  const [instructions, setInstructions] = useState("");
  const [deadline, setDeadline] = useState("2026-10-25T23:59");
  const [totalMarks, setTotalMarks] = useState("20");
  const [status, setStatus] = useState<AssignmentStatus>("Active");
  const [allowLate, setAllowLate] = useState(true);
  const [attachmentName, setAttachmentName] = useState("");
  const [formatPdf, setFormatPdf] = useState(true);
  const [formatDocx, setFormatDocx] = useState(false);
  const [formatZip, setFormatZip] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  // Re-seed the form whenever the modal is (re)opened for a different record.
  const seedKey = isOpen ? (initialAssignment?.id ?? "new") + (defaultCourseCode ?? "") : null;
  const [seededFor, setSeededFor] = useState<string | null>(null);
  if (seedKey !== null && seedKey !== seededFor) {
    setSeededFor(seedKey);
    if (initialAssignment) {
      setCourseCode(initialAssignment.courseCode);
      setTitle(initialAssignment.title);
      setInstructions(initialAssignment.instructions);
      setTotalMarks(String(initialAssignment.totalMarks));
      setStatus(initialAssignment.status);
      setAllowLate(initialAssignment.allowLate);
      setAttachmentName(initialAssignment.attachmentName ?? "");
      setFormatPdf(initialAssignment.allowedFormats.includes(".PDF"));
      setFormatDocx(initialAssignment.allowedFormats.includes(".DOCX"));
      setFormatZip(
        initialAssignment.allowedFormats.includes(".ZIP") ||
          initialAssignment.allowedFormats.includes(".TAR.GZ")
      );
    } else {
      setCourseCode(defaultCourseCode ?? "CSE-305");
      setTitle("");
      setInstructions("");
      setTotalMarks("20");
      setStatus("Active");
      setAllowLate(true);
      setAttachmentName("");
      setFormatPdf(true);
      setFormatDocx(false);
      setFormatZip(true);
    }
    setSuccess(false);
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const course = courseByCode(courseCode);
    const formats: string[] = [];
    if (formatPdf) formats.push(".PDF");
    if (formatDocx) formats.push(".DOCX");
    if (formatZip) formats.push(".ZIP");

    const saved: TeacherAssignmentLocal = {
      id: initialAssignment?.id ?? `asg-${Date.now()}`,
      title: title || "New Assignment Coursework",
      course: course.title,
      courseCode: course.code,
      section: course.section,
      dueDate: new Date(deadline).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      totalMarks: Number(totalMarks) || 20,
      submittedCount: initialAssignment?.submittedCount ?? 0,
      totalStudents: course.enrolled,
      status,
      allowedFormats: formats.length > 0 ? formats : [".PDF"],
      instructions,
      allowLate,
      attachmentName: attachmentName || undefined,
    };

    setTimeout(() => {
      setSubmitting(false);
      setSuccess(true);
      onAssignmentSaved?.(saved);
      setTimeout(() => {
        setSuccess(false);
        onClose();
      }, 1200);
    }, 500);
  };

  const selectedCourse = courseByCode(courseCode);

  return (
    <DashboardModal
      isOpen={isOpen}
      onClose={onClose}
      badge="Assignment Builder"
      badgeColor="gold"
      title={isEditing ? "Edit Assignment" : "Create New Assignment"}
      subtitle="Distribute homework, case studies, or programming projects to enrolled students"
      maxWidth="2xl"
    >
      {success ? (
        <div className="py-12 text-center animate-in zoom-in-95 duration-200">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mb-4 shadow-sm">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <h4 className="text-xl font-bold text-slate-900">
            {isEditing ? "Assignment Updated!" : "Assignment Saved!"}
          </h4>
          <p className="mt-1.5 text-xs text-slate-500 max-w-md mx-auto">
            “{title || "New Assignment Coursework"}” is now{" "}
            <strong className="text-slate-700">{status}</strong> for{" "}
            {courseLabel(selectedCourse)} · {selectedCourse.section}.
            {status === "Draft" && " Students cannot see it until you set it to Active."}
            {status === "Closed" && " Submissions are no longer accepted."}
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>
                Target Course <span className="text-red-500">*</span>
              </label>
              <select value={courseCode} onChange={(e) => setCourseCode(e.target.value)} className={selectCls}>
                {TEACHER_COURSES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {courseLabel(c)} · {c.section}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelCls}>
                Status / Publish State <span className="text-red-500">*</span>
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as AssignmentStatus)}
                className={selectCls}
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                    {s === "Draft"
                      ? " (hidden from students)"
                      : s === "Active"
                        ? " (accepting submissions)"
                        : " (submissions closed)"}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <DashboardInput
            label={<>Assignment Title <span className="text-red-500">*</span></>}
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Assignment 04: Normalization and BCNF Decomposition"
            labelClassName="text-xs font-bold text-slate-700 mb-1.5 tracking-normal normal-case"
          />

          <div>
            <label className={labelCls}>
              Task Instructions & Description <span className="text-red-500">*</span>
            </label>
            <textarea
              rows={4}
              required
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              placeholder="Provide complete submission guidelines, requirements, grading rubrics, and references..."
              className="w-full rounded-xl border border-slate-200 bg-white p-3 text-xs text-slate-800 focus:border-[#C69234] focus:ring-1 focus:ring-[#C69234] focus:outline-hidden resize-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <DashboardInput
              label={
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#C69234]" />
                  <span>Due Date & Time <span className="text-red-500">*</span></span>
                </span>
              }
              type="datetime-local"
              required
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              labelClassName="text-xs font-bold text-slate-700 mb-1.5 tracking-normal normal-case"
            />
            <DashboardInput
              label={<>Total Assessment Marks <span className="text-red-500">*</span></>}
              type="number"
              min="5"
              max="100"
              required
              value={totalMarks}
              onChange={(e) => setTotalMarks(e.target.value)}
              labelClassName="text-xs font-bold text-slate-700 mb-1.5 tracking-normal normal-case"
            />
          </div>

          <div>
            <label className={labelCls}>Attach Assignment Problem Sheet (PDF/ZIP)</label>
            <label className="flex items-center gap-3 border-2 border-dashed border-slate-200 hover:border-[#C69234] rounded-2xl px-4 py-3.5 cursor-pointer bg-slate-50/60 transition">
              <Paperclip className="w-5 h-5 text-slate-400 shrink-0" />
              <span className="text-xs text-slate-600 font-medium break-all">
                {attachmentName ||
                  "Choose a file — its name is shown on the assignment card"}
              </span>
              <input
                type="file"
                className="hidden"
                onChange={(e) => setAttachmentName(e.target.files?.[0]?.name ?? "")}
              />
            </label>
            {attachmentName && (
              <button
                type="button"
                onClick={() => setAttachmentName("")}
                className="mt-1.5 text-[11px] font-semibold text-red-500 hover:underline cursor-pointer"
              >
                Remove attachment
              </button>
            )}
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-slate-50/60 p-4 space-y-3">
            <label className="block text-xs font-bold text-slate-700">
              Accepted Submission Formats
            </label>
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-700 font-medium">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={formatPdf} onChange={(e) => setFormatPdf(e.target.checked)} className="rounded text-[#C69234] focus:ring-[#C69234]" />
                <span>PDF Document (.pdf)</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={formatDocx} onChange={(e) => setFormatDocx(e.target.checked)} className="rounded text-[#C69234] focus:ring-[#C69234]" />
                <span>Word Document (.docx)</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={formatZip} onChange={(e) => setFormatZip(e.target.checked)} className="rounded text-[#C69234] focus:ring-[#C69234]" />
                <span>Archive (.zip / .tar)</span>
              </label>
            </div>
            <div className="pt-2 border-t border-slate-200/60">
              <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-800">
                <input type="checkbox" checked={allowLate} onChange={(e) => setAllowLate(e.target.checked)} className="rounded text-[#C69234] focus:ring-[#C69234]" />
                <span>Allow Late Submissions (marked Late on the grader panel)</span>
              </label>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
            <DashboardButton type="button" variant="secondary" size="sm" onClick={onClose}>
              Cancel
            </DashboardButton>
            <DashboardButton type="submit" variant="gold" size="sm" loading={submitting}>
              {isEditing ? "Save Changes" : status === "Draft" ? "Save as Draft" : "Publish Assignment"}
            </DashboardButton>
          </div>
        </form>
      )}
    </DashboardModal>
  );
}
