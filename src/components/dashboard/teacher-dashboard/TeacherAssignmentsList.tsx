"use client";

import React, { useState } from "react";
import {
  Plus,
  Calendar,
  FileText,
  Search,
  Paperclip,
  Pencil,
  Trash2,
  CheckCircle2,
} from "lucide-react";
import CreateAssignmentModal from "./CreateAssignmentModal";
import AssignmentSubmissions from "./AssignmentSubmissions";
import {
  AssignmentStatus,
  INITIAL_ASSIGNMENTS,
  INITIAL_SUBMISSIONS,
  Submission,
  TEACHER_COURSES,
  TeacherAssignmentLocal,
} from "./teacherData";

const STATUS_BADGE: Record<AssignmentStatus, string> = {
  Draft: "bg-slate-100 border border-slate-200 text-slate-600",
  Active: "bg-emerald-50 border border-emerald-200 text-emerald-700",
  Closed: "bg-amber-50 border border-amber-200 text-amber-700",
};
const STATUS_LABEL: Record<AssignmentStatus, string> = {
  Draft: "Draft",
  Active: "Active · Accepting Submissions",
  Closed: "Closed",
};

interface TeacherAssignmentsListProps {
  /** When set, only this course's assignments are shown (course-detail tab). */
  fixedCourseCode?: string;
}

export default function TeacherAssignmentsList({ fixedCourseCode }: TeacherAssignmentsListProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editing, setEditing] = useState<TeacherAssignmentLocal | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCourse, setSelectedCourse] = useState(fixedCourseCode ?? "all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [assignments, setAssignments] = useState<TeacherAssignmentLocal[]>(INITIAL_ASSIGNMENTS);
  const [submissions, setSubmissions] = useState<Submission[]>(INITIAL_SUBMISSIONS);
  const [openAssignmentId, setOpenAssignmentId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [notice, setNotice] = useState("");

  const handleAssignmentSaved = (saved: TeacherAssignmentLocal) => {
    setAssignments((prev) => {
      const exists = prev.some((a) => a.id === saved.id);
      return exists ? prev.map((a) => (a.id === saved.id ? saved : a)) : [saved, ...prev];
    });
    setNotice(
      `“${saved.title}” saved as ${saved.status} for ${saved.courseCode} · ${saved.section}.`
    );
  };

  const handleDelete = (assignment: TeacherAssignmentLocal) => {
    setAssignments((prev) => prev.filter((a) => a.id !== assignment.id));
    setSubmissions((prev) => prev.filter((s) => s.assignmentId !== assignment.id));
    setConfirmDeleteId(null);
    setNotice(`“${assignment.title}” deleted.`);
  };

  const handleGradeSubmission = (submissionId: string, grade: number, feedback: string) => {
    setSubmissions((prev) =>
      prev.map((s) =>
        s.id === submissionId ? { ...s, grade, feedback, status: "Graded" } : s
      )
    );
  };

  const openAssignment = assignments.find((a) => a.id === openAssignmentId) ?? null;
  if (openAssignment) {
    return (
      <AssignmentSubmissions
        assignment={openAssignment}
        submissions={submissions.filter((s) => s.assignmentId === openAssignment.id)}
        onBack={() => setOpenAssignmentId(null)}
        onGradeSubmission={handleGradeSubmission}
      />
    );
  }

  const scoped = fixedCourseCode
    ? assignments.filter((a) => a.courseCode === fixedCourseCode)
    : assignments;

  const filteredAssignments = scoped.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.course.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.courseCode.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCourse = selectedCourse === "all" || item.courseCode === selectedCourse;
    const matchesStatus = statusFilter === "all" || item.status === statusFilter;
    return matchesSearch && matchesCourse && matchesStatus;
  });

  const totalSubmitted = scoped.reduce((sum, a) => sum + a.submittedCount, 0);
  const totalStudents = scoped.reduce((sum, a) => sum + a.totalStudents, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Assignments & Coursework
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-500">
            Monitor student submissions, evaluate deliverables, and configure deadlines
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditing(null);
            setIsModalOpen(true);
          }}
          className="inline-flex items-center gap-2 rounded-xl bg-[#C69234] hover:bg-[#B87A1E] px-4 py-2.5 text-xs font-bold text-white shadow-2xs transition active:scale-95 cursor-pointer self-start sm:self-auto"
        >
          <Plus className="h-4 w-4" />
          Create Assignment
        </button>
      </div>

      {notice && (
        <div className="flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-800">
          <CheckCircle2 className="h-4 w-4 shrink-0" /> {notice}
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs">
          <span className="text-[11px] font-medium text-slate-500">Total Assignments</span>
          <div className="mt-1 text-2xl font-extrabold text-slate-900">{scoped.length}</div>
          <span className="text-[10px] text-slate-400">
            {fixedCourseCode ? `In ${fixedCourseCode}` : `Across ${TEACHER_COURSES.length} courses`}
          </span>
        </div>
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs">
          <span className="text-[11px] font-medium text-slate-500">Active Deadlines</span>
          <div className="mt-1 text-2xl font-extrabold text-blue-600">
            {scoped.filter((a) => a.status === "Active").length}
          </div>
          <span className="text-[10px] text-slate-400">Open for submissions</span>
        </div>
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs">
          <span className="text-[11px] font-medium text-slate-500">Total Submitted</span>
          <div className="mt-1 text-2xl font-extrabold text-emerald-600">{totalSubmitted}</div>
          <span className="text-[10px] text-slate-400">Received deliverables</span>
        </div>
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs">
          <span className="text-[11px] font-medium text-slate-500">Avg Submission Rate</span>
          <div className="mt-1 text-2xl font-extrabold text-[#C69234]">
            {totalStudents ? Math.round((totalSubmitted / totalStudents) * 100) : 0}%
          </div>
          <span className="text-[10px] text-slate-400">Class engagement</span>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white p-3 rounded-2xl border border-slate-200/80 shadow-2xs">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search assignments by title or code..."
            className="w-full pl-9 pr-4 py-2 rounded-xl text-xs bg-slate-50 border border-slate-200 focus:outline-hidden focus:ring-1 focus:ring-[#C69234]"
          />
        </div>
        <div className="flex items-center gap-2 overflow-x-auto">
          {!fixedCourseCode && (
            <select
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
              className="px-3 py-2 rounded-xl text-xs bg-slate-50 border border-slate-200 font-medium text-slate-700 focus:outline-hidden"
            >
              <option value="all">All Courses</option>
              {TEACHER_COURSES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.code} ({c.title})
                </option>
              ))}
            </select>
          )}
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
            {["all", "Draft", "Active", "Closed"].map((tab) => (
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
                {tab === "all" ? "All" : tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {filteredAssignments.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
            <FileText className="w-10 h-10 mx-auto text-slate-300 mb-2" />
            <p className="text-sm font-semibold text-slate-700">No assignments found</p>
            <p className="text-xs text-slate-400 mt-1">
              Try adjusting your filters or click Create Assignment.
            </p>
          </div>
        ) : (
          filteredAssignments.map((assignment) => {
            const submissionPercent = assignment.totalStudents
              ? Math.round((assignment.submittedCount / assignment.totalStudents) * 100)
              : 0;
            const shownSubmissions = submissions.filter(
              (s) => s.assignmentId === assignment.id
            );
            const gradedShown = shownSubmissions.filter((s) => s.status === "Graded").length;

            return (
              <div
                key={assignment.id}
                className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-2xs hover:border-slate-300 transition duration-200 flex flex-col md:flex-row md:items-center justify-between gap-5"
              >
                <div className="space-y-2 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
                      {assignment.courseCode} · {assignment.course} · {assignment.section}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${STATUS_BADGE[assignment.status]}`}
                    >
                      {STATUS_LABEL[assignment.status]}
                    </span>
                    <span className="text-xs font-bold text-[#C69234]">
                      {assignment.totalMarks} Points
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 leading-snug">
                    {assignment.title}
                  </h3>
                  {assignment.instructions && (
                    <p className="text-xs text-slate-500 line-clamp-2 max-w-2xl">
                      {assignment.instructions}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 pt-1">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      Due: <strong className="text-slate-700">{assignment.dueDate}</strong>
                    </span>
                    <span className="flex items-center gap-1.5">
                      <FileText className="w-3.5 h-3.5 text-slate-400" />
                      Formats: {assignment.allowedFormats.join(", ")}
                    </span>
                    <span>Late submissions: {assignment.allowLate ? "Allowed" : "Not allowed"}</span>
                    {assignment.attachmentName && (
                      <span className="flex items-center gap-1.5">
                        <Paperclip className="w-3.5 h-3.5 text-slate-400" />
                        {assignment.attachmentName}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-3 border-t md:border-t-0 pt-4 md:pt-0 shrink-0">
                  <div className="w-full sm:w-52 space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-500 font-medium">Submissions</span>
                      <span className="font-bold text-slate-800">
                        {assignment.submittedCount}/{assignment.totalStudents} ({submissionPercent}%)
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          submissionPercent >= 80 ? "bg-emerald-500" : "bg-[#C69234]"
                        }`}
                        style={{ width: `${submissionPercent}%` }}
                      />
                    </div>
                    <span className="text-[10px] text-slate-400">
                      {gradedShown} of {shownSubmissions.length} shown submissions graded
                    </span>
                  </div>

                  {confirmDeleteId === assignment.id ? (
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-semibold text-red-600">Delete this assignment?</span>
                      <button
                        type="button"
                        onClick={() => handleDelete(assignment)}
                        className="px-3 py-1.5 rounded-lg bg-red-600 text-white font-bold cursor-pointer"
                      >
                        Yes, delete
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="px-3 py-1.5 rounded-lg border border-slate-200 font-semibold text-slate-600 cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setOpenAssignmentId(assignment.id)}
                        className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition active:scale-95 cursor-pointer shadow-2xs"
                      >
                        Submissions ({assignment.submittedCount})
                      </button>
                      <button
                        type="button"
                        title="Edit assignment"
                        onClick={() => {
                          setEditing(assignment);
                          setIsModalOpen(true);
                        }}
                        className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 transition cursor-pointer"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        title="Delete assignment"
                        onClick={() => setConfirmDeleteId(assignment.id)}
                        className="p-2 rounded-xl border border-slate-200 text-red-500 hover:bg-red-50 transition cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      <CreateAssignmentModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditing(null);
        }}
        initialAssignment={editing}
        defaultCourseCode={fixedCourseCode}
        onAssignmentSaved={handleAssignmentSaved}
      />
    </div>
  );
}
