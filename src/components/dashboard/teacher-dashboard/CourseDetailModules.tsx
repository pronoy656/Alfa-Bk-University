"use client";

import React, { useState } from "react";
import {
  CalendarClock,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  FileText,
  MapPin,
  Paperclip,
  PlayCircle,
  Plus,
  Trash2,
  Users,
} from "lucide-react";
import UploadLectureModal from "./UploadLectureModal";
import TeacherAssignmentsList from "./TeacherAssignmentsList";
import TeacherQuizzesList from "./TeacherQuizzesList";
import GradebookPanel from "./GradebookPanel";
import AttendancePanel from "./AttendancePanel";
import {
  CourseMaterial,
  INITIAL_ASSIGNMENTS,
  INITIAL_GRADES,
  INITIAL_MATERIALS,
  INITIAL_MODULES,
  INITIAL_QUIZZES,
  LectureLocal,
  LectureModuleLocal,
  MaterialCategory,
  STUDENTS,
  courseByCode,
  gradeFor,
} from "./teacherData";

interface CourseDetailModulesProps {
  courseCode?: string;
  onAddLectureClick?: () => void;
  onBackToCourses: () => void;
}

const TABS = [
  "Overview",
  "Lectures",
  "Materials",
  "Assignments",
  "Quizzes",
  "Students",
  "Attendance",
  "Grades",
] as const;
type Tab = (typeof TABS)[number];

const MATERIAL_CATEGORIES: MaterialCategory[] = [
  "Slides",
  "Notes",
  "Lab Sheet",
  "Reference",
  "Past Paper",
];
const inputCls =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-slate-800 focus:border-[#C69234] focus:ring-1 focus:ring-[#C69234] focus:outline-hidden";
const labelCls = "block text-xs font-bold text-slate-700 mb-1.5";

const STUDENT_EXTRA: Record<string, { attendance: number; submitted: string }> = {
  "STU-2024-0451": { attendance: 92, submitted: "4/4" },
  "STU-2024-0452": { attendance: 96, submitted: "4/4" },
  "STU-2024-0453": { attendance: 78, submitted: "3/4" },
  "STU-2024-0454": { attendance: 90, submitted: "4/4" },
  "STU-2024-0455": { attendance: 71, submitted: "2/4" },
  "STU-2024-0456": { attendance: 88, submitted: "4/4" },
  "STU-2024-0457": { attendance: 94, submitted: "4/4" },
  "STU-2024-0458": { attendance: 82, submitted: "3/4" },
};

export default function CourseDetailModules({
  courseCode = "CSE-305",
  onAddLectureClick,
  onBackToCourses,
}: CourseDetailModulesProps) {
  const course = courseByCode(courseCode);
  const [activeTab, setActiveTab] = useState<Tab>("Overview");
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [editingLecture, setEditingLecture] = useState<LectureLocal | null>(null);
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>({
    "mod-1": true,
    "mod-2": false,
  });
  const [modules, setModules] = useState<LectureModuleLocal[]>(INITIAL_MODULES);
  const [materials, setMaterials] = useState<CourseMaterial[]>(INITIAL_MATERIALS);
  const [notice, setNotice] = useState("");

  // Add Material form
  const [showMaterialForm, setShowMaterialForm] = useState(false);
  const [matTitle, setMatTitle] = useState("");
  const [matCategory, setMatCategory] = useState<MaterialCategory>("Slides");
  const [matFileName, setMatFileName] = useState("");
  const [matSize, setMatSize] = useState("");

  const allLectures = modules.flatMap((m) => m.lectures);
  const publishedLectures = allLectures.filter((l) => l.status === "Published").length;
  const courseAssignments = INITIAL_ASSIGNMENTS.filter((a) => a.courseCode === course.code);
  const courseQuizzes = INITIAL_QUIZZES.filter((q) => q.courseCode === course.code);
  const gradeRows = INITIAL_GRADES[course.code] ?? [];
  const classAverage = gradeRows.length
    ? Math.round(
        gradeRows.reduce(
          (sum, r) => sum + r.marks.assignment + r.marks.quiz + r.marks.midterm + r.marks.final,
          0
        ) / gradeRows.length
      )
    : 0;

  const handleLectureSaved = (lecture: LectureLocal, moduleTitle: string) => {
    setModules((prev) => {
      const exists = prev.some((m) => m.lectures.some((l) => l.id === lecture.id));
      if (exists) {
        return prev.map((m) => ({
          ...m,
          lectures: m.lectures.map((l) => (l.id === lecture.id ? lecture : l)),
        }));
      }
      const target = prev.find((m) => m.title === moduleTitle) ?? prev[0];
      return prev.map((m) =>
        m.id === target.id ? { ...m, lectures: [...m.lectures, lecture] } : m
      );
    });
    setExpandedModules((prev) => ({ ...prev, "mod-1": true }));
    setNotice(
      `Lecture “${lecture.title}” saved as ${lecture.status} in ${moduleTitle}.`
    );
  };

  const handleDeleteLecture = (lecture: LectureLocal) => {
    setModules((prev) =>
      prev.map((m) => ({ ...m, lectures: m.lectures.filter((l) => l.id !== lecture.id) }))
    );
    setNotice(`Lecture “${lecture.title}” deleted.`);
  };

  const handleAddMaterial = (e: React.FormEvent) => {
    e.preventDefault();
    const ext = matFileName.includes(".")
      ? matFileName.split(".").pop()!.toUpperCase()
      : "FILE";
    const material: CourseMaterial = {
      id: `mat-${Date.now()}`,
      title: matTitle.trim(),
      category: matCategory,
      fileName: matFileName.trim(),
      fileType: ext,
      size: matSize.trim() || "—",
      uploadedAt: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
    };
    setMaterials((prev) => [material, ...prev]);
    setMatTitle("");
    setMatFileName("");
    setMatSize("");
    setShowMaterialForm(false);
    setNotice(
      `Material “${material.title}” (${material.category} · ${material.fileName} · ${material.size}) added for ${course.code} students.`
    );
  };

  const toggleModule = (modId: string) =>
    setExpandedModules((prev) => ({ ...prev, [modId]: !prev[modId] }));

  return (
    <div className="space-y-6">
      {/* Course banner */}
      <div className="relative overflow-hidden rounded-2xl bg-[#0B1E36] p-6 sm:p-7 text-white shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <button
              type="button"
              onClick={onBackToCourses}
              className="text-xs text-slate-300 hover:text-white transition cursor-pointer mb-1 inline-flex items-center gap-1"
            >
              ← Back to Courses
            </button>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              {course.title}
            </h1>
            <p className="mt-1 text-xs text-slate-300">
              Fall 2026 Semester · {course.section} · {course.enrolled} Enrolled Students ·{" "}
              {course.room} · Department of {course.department}
            </p>
          </div>
          <div className="self-start sm:self-auto">
            <span className="rounded-full bg-[#C69234] px-3.5 py-1 text-xs font-semibold text-white shadow-2xs">
              {course.code} · {course.credits} Credits
            </span>
          </div>
        </div>
      </div>

      {/* Tab navigation */}
      <div className="border-b border-slate-200">
        <div className="flex items-center gap-6 overflow-x-auto scrollbar-none text-xs sm:text-sm font-medium">
          {TABS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setActiveTab(t)}
              className={`pb-3 border-b-2 whitespace-nowrap transition cursor-pointer ${
                activeTab === t
                  ? "border-[#C69234] text-[#C69234] font-bold"
                  : "border-transparent text-slate-500 hover:text-slate-800"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {notice && (activeTab === "Lectures" || activeTab === "Materials") && (
        <div className="flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-800">
          <CheckCircle2 className="h-4 w-4 shrink-0" /> {notice}
        </div>
      )}

      {/* ---------- Overview ---------- */}
      {activeTab === "Overview" && (
        <div className="space-y-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              ["Enrolled Students", String(course.enrolled), `${course.section} · ${course.room}`],
              ["Lectures", `${publishedLectures}/${allLectures.length} published`, `${allLectures.length - publishedLectures} draft`],
              ["Materials", String(materials.length), "Slides, notes, lab sheets"],
              ["Class Average", `${classAverage}/100`, `Grade ${gradeFor(classAverage).grade} · GPA ${gradeFor(classAverage).gpa.toFixed(2)}`],
            ].map(([label, value, sub]) => (
              <div key={label} className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs">
                <span className="text-xs font-medium text-slate-500">{label}</span>
                <div className="mt-2 text-2xl font-extrabold text-slate-900 tracking-tight">{value}</div>
                <span className="mt-1 block text-[11px] text-slate-400">{sub}</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
            <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs space-y-3">
              <h3 className="text-base font-bold text-slate-900">Course Summary</h3>
              <dl className="space-y-2 text-xs">
                {[
                  ["Course", `${course.title} (${course.code})`],
                  ["Section", course.section],
                  ["Credits", String(course.credits)],
                  ["Department", course.department],
                  ["Room", course.room],
                  ["Grading scheme", "Assignment /10 + Quiz /10 + Midterm /30 + Final /50 = /100"],
                ].map(([k, v]) => (
                  <div key={k} className="flex items-start justify-between gap-4">
                    <dt className="font-semibold text-slate-500">{k}</dt>
                    <dd className="font-medium text-slate-800 text-right">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="flex flex-wrap gap-2 pt-2">
                {(["Lectures", "Materials", "Assignments", "Quizzes", "Grades"] as Tab[]).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setActiveTab(t)}
                    className="rounded-xl border border-slate-200 px-3 py-1.5 text-[11px] font-bold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
                  >
                    Open {t} →
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs space-y-4">
              <div>
                <h3 className="text-base font-bold text-slate-900">Assignments in this Course</h3>
                {courseAssignments.length === 0 ? (
                  <p className="mt-2 text-xs text-slate-400">No assignments yet for {course.code}.</p>
                ) : (
                  <ul className="mt-3 space-y-2.5">
                    {courseAssignments.map((a) => (
                      <li key={a.id} className="flex items-center justify-between gap-3 text-xs">
                        <span className="font-semibold text-slate-800">{a.title}</span>
                        <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-bold text-slate-600">
                          {a.status} · due {a.dueDate}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="border-t border-slate-100 pt-4">
                <h3 className="text-base font-bold text-slate-900">Quizzes in this Course</h3>
                {courseQuizzes.length === 0 ? (
                  <p className="mt-2 text-xs text-slate-400">No quizzes yet for {course.code}.</p>
                ) : (
                  <ul className="mt-3 space-y-2.5">
                    {courseQuizzes.map((q) => (
                      <li key={q.id} className="flex items-center justify-between gap-3 text-xs">
                        <span className="font-semibold text-slate-800">{q.title}</span>
                        <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-bold text-slate-600">
                          {q.status} · {q.questions.length} questions · {q.date}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <p className="flex items-center gap-2 text-[11px] text-slate-400">
                <CalendarClock className="h-3.5 w-3.5" />
                Weekly classes run Sunday–Thursday. See the Routine page for this course&apos;s
                slots in {course.room}.
                <MapPin className="h-3.5 w-3.5" /> {course.room}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ---------- Lectures ---------- */}
      {activeTab === "Lectures" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base sm:text-lg font-bold text-slate-900">
              Course Lectures & Modules
            </h2>
            <button
              type="button"
              onClick={() => {
                if (onAddLectureClick) onAddLectureClick();
                else {
                  setEditingLecture(null);
                  setIsUploadModalOpen(true);
                }
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#C69234] hover:bg-[#B87A1E] px-4 py-2 text-xs font-bold text-white shadow-2xs transition active:scale-95 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" /> Add Lecture
            </button>
          </div>

          {modules.map((mod) => {
            const isExpanded = !!expandedModules[mod.id];
            return (
              <div
                key={mod.id}
                className="rounded-2xl border border-slate-200/80 bg-white overflow-hidden shadow-2xs transition"
              >
                <button
                  type="button"
                  onClick={() => toggleModule(mod.id)}
                  className="w-full flex items-center justify-between p-4 sm:p-5 text-left hover:bg-slate-50/50 transition cursor-pointer"
                >
                  <span className="flex items-center gap-2.5">
                    {isExpanded ? (
                      <ChevronDown className="h-4 w-4 text-slate-500" />
                    ) : (
                      <ChevronRight className="h-4 w-4 text-slate-500" />
                    )}
                    <span className="text-sm sm:text-base font-bold text-slate-900">{mod.title}</span>
                  </span>
                  <span className="text-xs text-slate-400 font-normal">
                    {mod.lectures.length} Lectures
                    {isExpanded ? "" : " · Collapsed"}
                  </span>
                </button>

                {isExpanded && (
                  <div className="p-4 sm:p-5 pt-0 space-y-2.5">
                    {mod.lectures.length === 0 && (
                      <p className="text-xs text-slate-400 py-2">
                        No lectures in this module yet. Use Add Lecture to add one.
                      </p>
                    )}
                    {mod.lectures.map((lec) => (
                      <div
                        key={lec.id}
                        className="flex items-start justify-between gap-3 rounded-xl bg-slate-50/80 p-3.5 border border-slate-100 hover:bg-slate-100/60 transition"
                      >
                        <div className="flex items-start gap-3 min-w-0">
                          <PlayCircle className="h-4 w-4 text-slate-600 shrink-0 mt-0.5" />
                          <div className="min-w-0 space-y-1">
                            <span className="text-xs sm:text-sm font-semibold text-slate-800 block">
                              {lec.title}
                              <span
                                className={`ml-2 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                                  lec.status === "Published"
                                    ? "bg-emerald-50 text-emerald-700"
                                    : "bg-slate-200 text-slate-600"
                                }`}
                              >
                                {lec.status}
                              </span>
                            </span>
                            {lec.description && (
                              <p className="text-xs text-slate-500 leading-relaxed">{lec.description}</p>
                            )}
                            <p className="text-[11px] text-slate-400">
                              {lec.duration} · {lec.type}
                              {lec.fileName && <> · {lec.fileName}</>}
                              {lec.videoUrl && <> · {lec.videoUrl}</>}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 shrink-0 text-xs">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingLecture(lec);
                              setIsUploadModalOpen(true);
                            }}
                            className="font-medium text-slate-500 hover:text-slate-800 transition cursor-pointer"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteLecture(lec)}
                            className="font-medium text-red-500 hover:text-red-700 transition cursor-pointer"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* ---------- Materials ---------- */}
      {activeTab === "Materials" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base sm:text-lg font-bold text-slate-900">Course Materials</h2>
            <button
              type="button"
              onClick={() => setShowMaterialForm((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#C69234] hover:bg-[#B87A1E] px-4 py-2 text-xs font-bold text-white shadow-2xs transition active:scale-95 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" /> {showMaterialForm ? "Cancel" : "Add Material"}
            </button>
          </div>

          {showMaterialForm && (
            <form
              onSubmit={handleAddMaterial}
              className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs space-y-4"
            >
              <h3 className="text-sm font-bold text-slate-900">
                Add Material — {course.code} · {course.section}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>
                    Material Title <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={matTitle}
                    onChange={(e) => setMatTitle(e.target.value)}
                    placeholder="e.g. Week 05 Slides: Normalization"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Category</label>
                  <select
                    value={matCategory}
                    onChange={(e) => setMatCategory(e.target.value as MaterialCategory)}
                    className={inputCls}
                  >
                    {MATERIAL_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={labelCls}>
                    File <span className="text-red-500">*</span>
                  </label>
                  <label className="flex items-center gap-3 border-2 border-dashed border-slate-200 hover:border-[#C69234] rounded-2xl px-4 py-3 cursor-pointer bg-slate-50/60 transition">
                    <Paperclip className="w-4 h-4 text-slate-400 shrink-0" />
                    <span className="text-xs text-slate-600 font-medium break-all">
                      {matFileName || "Choose a file — name and type are shown in the list"}
                    </span>
                    <input
                      type="file"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        setMatFileName(file?.name ?? "");
                        if (file) {
                          setMatSize(
                            file.size >= 1024 * 1024
                              ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
                              : `${Math.max(1, Math.round(file.size / 1024))} KB`
                          );
                        }
                      }}
                    />
                  </label>
                </div>
                <div>
                  <label className={labelCls}>File Size</label>
                  <input
                    type="text"
                    value={matSize}
                    onChange={(e) => setMatSize(e.target.value)}
                    placeholder="e.g. 2.4 MB (auto-filled from the file)"
                    className={inputCls}
                  />
                </div>
              </div>
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={!matFileName}
                  className="rounded-xl bg-[#C69234] hover:bg-[#B87A1E] disabled:opacity-50 disabled:cursor-not-allowed px-6 py-2.5 text-xs font-bold text-white shadow-sm transition active:scale-95 cursor-pointer"
                >
                  Add Material
                </button>
              </div>
            </form>
          )}

          {materials.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
              <FileText className="w-10 h-10 mx-auto text-slate-300 mb-2" />
              <p className="text-sm font-semibold text-slate-700">No materials yet</p>
              <p className="text-xs text-slate-400 mt-1">
                Add slides, notes or lab sheets for {course.code} students.
              </p>
            </div>
          ) : (
            <div className="rounded-2xl border border-slate-200/80 bg-white overflow-hidden shadow-2xs">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="py-3 px-4">Title</th>
                    <th className="py-3 px-4">Category</th>
                    <th className="py-3 px-4 hidden sm:table-cell">File</th>
                    <th className="py-3 px-4 hidden md:table-cell">Type</th>
                    <th className="py-3 px-4 hidden md:table-cell">Size</th>
                    <th className="py-3 px-4 hidden lg:table-cell">Uploaded</th>
                    <th className="py-3 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {materials.map((mat) => (
                    <tr key={mat.id} className="hover:bg-slate-50/50">
                      <td className="py-3 px-4 font-bold text-slate-900">{mat.title}</td>
                      <td className="py-3 px-4">
                        <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold text-amber-700">
                          {mat.category}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-slate-500 hidden sm:table-cell">{mat.fileName}</td>
                      <td className="py-3 px-4 text-slate-500 hidden md:table-cell">{mat.fileType}</td>
                      <td className="py-3 px-4 text-slate-500 hidden md:table-cell">{mat.size}</td>
                      <td className="py-3 px-4 text-slate-500 hidden lg:table-cell">{mat.uploadedAt}</td>
                      <td className="py-3 px-4 text-right">
                        <button
                          type="button"
                          title="Delete material"
                          onClick={() => {
                            setMaterials((prev) => prev.filter((m) => m.id !== mat.id));
                            setNotice(`Material “${mat.title}” deleted.`);
                          }}
                          className="p-2 rounded-xl border border-slate-200 text-red-500 hover:bg-red-50 transition cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* ---------- Assignments / Quizzes / Attendance / Grades ---------- */}
      {activeTab === "Assignments" && <TeacherAssignmentsList fixedCourseCode={course.code} />}
      {activeTab === "Quizzes" && <TeacherQuizzesList fixedCourseCode={course.code} embedded />}
      {activeTab === "Attendance" && (
        <AttendancePanel fixedCourseCode={course.code} showHeading={false} />
      )}
      {activeTab === "Grades" && (
        <GradebookPanel fixedCourseCode={course.code} showHeading={false} />
      )}

      {/* ---------- Students ---------- */}
      {activeTab === "Students" && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Users className="h-5 w-5 text-[#C69234]" />
            <h2 className="text-base sm:text-lg font-bold text-slate-900">
              Enrolled Students — {course.section}
            </h2>
            <span className="text-xs text-slate-400">
              {course.enrolled} enrolled · showing {STUDENTS.length}
            </span>
          </div>
          <div className="rounded-2xl border border-slate-200/80 bg-white overflow-hidden shadow-2xs">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="py-3 px-4">Student</th>
                  <th className="py-3 px-4">Student ID</th>
                  <th className="py-3 px-4">Section</th>
                  <th className="py-3 px-4 text-center">Attendance</th>
                  <th className="py-3 px-4 text-center">Assignments Submitted</th>
                  <th className="py-3 px-4 text-center">Current Total</th>
                  <th className="py-3 px-4 text-center">Grade</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {STUDENTS.map((st) => {
                  const extra = STUDENT_EXTRA[st.id];
                  const gradeRow = gradeRows.find((r) => r.studentId === st.id);
                  const total = gradeRow
                    ? gradeRow.marks.assignment +
                      gradeRow.marks.quiz +
                      gradeRow.marks.midterm +
                      gradeRow.marks.final
                    : null;
                  return (
                    <tr key={st.id} className="hover:bg-slate-50/50">
                      <td className="py-3 px-4 font-bold text-slate-900">{st.name}</td>
                      <td className="py-3 px-4 text-slate-500">{st.id}</td>
                      <td className="py-3 px-4 text-slate-500">{course.section}</td>
                      <td className="py-3 px-4 text-center font-semibold text-slate-700">
                        {extra ? `${extra.attendance}%` : "—"}
                      </td>
                      <td className="py-3 px-4 text-center font-semibold text-slate-700">
                        {extra?.submitted ?? "—"}
                      </td>
                      <td className="py-3 px-4 text-center font-extrabold text-[#0B1E36]">
                        {total !== null ? `${total}/100` : "—"}
                      </td>
                      <td className="py-3 px-4 text-center">
                        {total !== null ? (
                          <span className="rounded-md bg-amber-50 px-2.5 py-0.5 text-xs font-bold text-amber-700">
                            {gradeFor(total).grade}
                          </span>
                        ) : (
                          "—"
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <UploadLectureModal
        isOpen={isUploadModalOpen}
        onClose={() => {
          setIsUploadModalOpen(false);
          setEditingLecture(null);
        }}
        defaultCourseCode={course.code}
        initialLecture={editingLecture}
        onLectureSaved={handleLectureSaved}
      />
    </div>
  );
}
