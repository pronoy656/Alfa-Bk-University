"use client";

import React, { useState } from "react";
import { CheckCircle2, Clock, Calendar } from "lucide-react";
import { DashboardModal, DashboardButton, DashboardInput } from "@/components/shared";
import {
  QuizStatus,
  TEACHER_COURSES,
  TeacherQuizLocal,
  courseByCode,
  courseLabel,
} from "./teacherData";

interface CreateQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  /** When set, the modal edits this quiz (questions are kept as-is). */
  initialQuiz?: TeacherQuizLocal | null;
  defaultCourseCode?: string;
  onQuizSaved?: (quiz: TeacherQuizLocal) => void;
}

const STATUSES: QuizStatus[] = ["Draft", "Scheduled", "Live", "Completed"];
const selectCls =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-slate-800 font-medium focus:border-[#C69234] focus:ring-1 focus:ring-[#C69234] focus:outline-hidden";
const labelCls = "block text-xs font-bold text-slate-700 mb-1.5";

export default function CreateQuizModal({
  isOpen,
  onClose,
  initialQuiz,
  defaultCourseCode,
  onQuizSaved,
}: CreateQuizModalProps) {
  const isEditing = !!initialQuiz;
  const [courseCode, setCourseCode] = useState("CSE-305");
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState<QuizStatus>("Scheduled");
  const [duration, setDuration] = useState("30 mins");
  const [date, setDate] = useState("2026-10-28T10:00");
  const [instructions, setInstructions] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  // Re-seed the form whenever the modal is (re)opened for a different record.
  const seedKey = isOpen ? (initialQuiz?.id ?? "new") + (defaultCourseCode ?? "") : null;
  const [seededFor, setSeededFor] = useState<string | null>(null);
  if (seedKey !== null && seedKey !== seededFor) {
    setSeededFor(seedKey);
    if (initialQuiz) {
      setCourseCode(initialQuiz.courseCode);
      setTitle(initialQuiz.title);
      setStatus(initialQuiz.status);
      setDuration(initialQuiz.duration);
      setInstructions(initialQuiz.instructions);
    } else {
      setCourseCode(defaultCourseCode ?? "CSE-305");
      setTitle("");
      setStatus("Scheduled");
      setDuration("30 mins");
      setInstructions("");
    }
    setSuccess(false);
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const course = courseByCode(courseCode);
    const saved: TeacherQuizLocal = {
      id: initialQuiz?.id ?? `q-${Date.now()}`,
      title: title || "New Academic Quiz",
      course: course.title,
      courseCode: course.code,
      section: course.section,
      date: new Date(date).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      duration,
      submissions: initialQuiz?.submissions ?? `0/${course.enrolled}`,
      status,
      instructions,
      // Question count and total marks derive from this list (Manage Questions).
      questions: initialQuiz?.questions ?? [],
    };

    setTimeout(() => {
      setSubmitting(false);
      setSuccess(true);
      onQuizSaved?.(saved);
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
      badge="Assessment Management"
      badgeColor="gold"
      title={isEditing ? "Edit Quiz" : "Create New Online Quiz"}
      subtitle="Publish timed assessments; add MCQ, True/False and Short Answer questions from Manage Questions"
      maxWidth="2xl"
    >
      {success ? (
        <div className="py-12 text-center animate-in zoom-in-95 duration-200">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mb-4 shadow-sm">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <h4 className="text-xl font-bold text-slate-900">
            {isEditing ? "Quiz Updated!" : "Quiz Saved!"}
          </h4>
          <p className="mt-1.5 text-xs text-slate-500 max-w-md mx-auto">
            “{title || "New Academic Quiz"}” is now{" "}
            <strong className="text-slate-700">{status}</strong> for{" "}
            {courseLabel(selectedCourse)} · {selectedCourse.section}.
            {!isEditing && " Open Manage Questions to add questions before it goes live."}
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
            <DashboardInput
              label={<>Quiz Title <span className="text-red-500">*</span></>}
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Quiz 03: Transaction ACID Guarantees"
              labelClassName="text-xs font-bold text-slate-700 mb-1.5 tracking-normal normal-case"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className={labelCls}>
                Status / Publish State <span className="text-red-500">*</span>
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as QuizStatus)}
                className={selectCls}
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                    {s === "Draft"
                      ? " (hidden from students)"
                      : s === "Scheduled"
                        ? " (visible, opens later)"
                        : s === "Live"
                          ? " (students can attempt now)"
                          : " (attempts closed)"}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={`${labelCls} flex items-center gap-1.5`}>
                <Clock className="w-3.5 h-3.5 text-[#C69234]" />
                <span>Timer Duration</span>
              </label>
              <select value={duration} onChange={(e) => setDuration(e.target.value)} className={selectCls}>
                <option value="15 mins">15 Minutes</option>
                <option value="20 mins">20 Minutes</option>
                <option value="30 mins">30 Minutes</option>
                <option value="45 mins">45 Minutes</option>
                <option value="60 mins">60 Minutes</option>
              </select>
            </div>
            <DashboardInput
              label={
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#C69234]" />
                  <span>Quiz Open Date & Time</span>
                </span>
              }
              type="datetime-local"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              labelClassName="text-xs font-bold text-slate-700 mb-1.5 tracking-normal normal-case"
            />
          </div>

          <p className="rounded-xl bg-slate-50 border border-slate-100 px-3.5 py-2.5 text-[11px] text-slate-500">
            Question count and total marks are not typed here — they are calculated from the
            questions you add in <strong className="text-slate-700">Manage Questions</strong>
            {isEditing && initialQuiz
              ? ` (currently ${initialQuiz.questions.length} questions · ${initialQuiz.questions.reduce((s, q) => s + q.marks, 0)} marks).`
              : " (a new quiz starts with 0 questions)."}
          </p>

          <div>
            <label className={labelCls}>Quiz Instructions for Students</label>
            <textarea
              rows={3}
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              placeholder="e.g. Ensure a stable internet connection. No negative marking. You will have 30 minutes once started..."
              className="w-full rounded-xl border border-slate-200 bg-white p-3 text-xs text-slate-800 focus:border-[#C69234] focus:ring-1 focus:ring-[#C69234] focus:outline-hidden resize-none"
            />
            <p className="mt-1 text-[11px] text-slate-400">
              Shown to students on the pre-quiz screen before they start.
            </p>
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
            <DashboardButton type="button" variant="secondary" size="sm" onClick={onClose}>
              Cancel
            </DashboardButton>
            <DashboardButton type="submit" variant="gold" size="sm" loading={submitting}>
              {isEditing ? "Save Changes" : status === "Draft" ? "Save as Draft" : "Save Quiz"}
            </DashboardButton>
          </div>
        </form>
      )}
    </DashboardModal>
  );
}
