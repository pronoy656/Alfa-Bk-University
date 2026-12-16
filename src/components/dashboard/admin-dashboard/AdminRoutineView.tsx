"use client";

import React, { useMemo, useState } from "react";
import { Plus, ChevronDown, CheckCircle2, Pencil, Trash2 } from "lucide-react";
import { DashboardModal, DashboardButton } from "@/components/shared";
import { CLASS_DAYS, DEPARTMENTS, PROGRAMS, TEACHER_ROSTER } from "./canonical";

interface RoutineEntry {
  id: string;
  day: string;
  timeWindow: string;
  courseCode: string;
  courseName: string;
  room: string;
  instructor: string;
  department: string;
  program: string;
  semester: string;
  section: string;
  color: "blue" | "green" | "yellow" | "purple";
}

const TIME_WINDOWS = ["08:30 - 10:00", "10:00 - 11:30", "11:30 - 13:00", "13:00 - 14:30", "14:30 - 16:00"];
const SEMESTERS = ["Fall 2026", "Spring 2026", "Fall 2025"];
const SECTIONS = ["A", "B", "C"];

const COLOR_CLASSES: Record<RoutineEntry["color"], string> = {
  blue: "bg-[#EAF5FC] border-[#D5EBF9] [&_.code]:text-[#2377A6]",
  green: "bg-[#EDF8F0] border-[#D6F0DD] [&_.code]:text-[#24854B]",
  yellow: "bg-[#FFF9E6] border-[#FFE8A3] [&_.code]:text-[#B3791B]",
  purple: "bg-[#F4EDFC] border-[#E3D1FA] [&_.code]:text-[#7E42C4]",
};

const base = { department: "CSE", program: "B.Sc. CSE", semester: "Fall 2026", section: "A" };

const initialEntries: RoutineEntry[] = [
  { id: "rt-1", day: "Sunday", timeWindow: "08:30 - 10:00", courseCode: "CSE-305", courseName: "Database Management Systems", room: "Room 402", instructor: "Dr. Mohammad Rahman", color: "blue", ...base },
  { id: "rt-2", day: "Monday", timeWindow: "10:00 - 11:30", courseCode: "CSE-311", courseName: "Software Engineering", room: "Room 302", instructor: "Kamrul Hasan", color: "green", ...base },
  { id: "rt-3", day: "Tuesday", timeWindow: "11:30 - 13:00", courseCode: "CSE-315", courseName: "Computer Networks", room: "Lab C", instructor: "Ms. Sultana Ahmed", color: "yellow", ...base },
  { id: "rt-4", day: "Wednesday", timeWindow: "13:00 - 14:30", courseCode: "CSE-320", courseName: "Web Development", room: "Lab B", instructor: "Ms. Farhana Sultana", color: "purple", ...base },
  { id: "rt-5", day: "Thursday", timeWindow: "08:30 - 10:00", courseCode: "CSE-201", courseName: "Data Structures", room: "Room 301", instructor: "Prof. Dr. Milan Stanković", color: "blue", ...base },
  { id: "rt-6", day: "Sunday", timeWindow: "11:30 - 13:00", courseCode: "CSE-401", courseName: "Artificial Intelligence", room: "Room 501", instructor: "Prof. Dr. Milan Stanković", color: "green", ...base },
  { id: "rt-7", day: "Tuesday", timeWindow: "08:30 - 10:00", courseCode: "CSE-305", courseName: "Database Management Systems", room: "Room 402", instructor: "Dr. Mohammad Rahman", color: "blue", ...base },
  { id: "rt-8", day: "Wednesday", timeWindow: "10:00 - 11:30", courseCode: "CSE-311", courseName: "Software Engineering", room: "Room 302", instructor: "Kamrul Hasan", color: "green", ...base },
  { id: "rt-9", day: "Monday", timeWindow: "08:30 - 10:00", courseCode: "EEE-101", courseName: "Electric Circuits", room: "Lab C", instructor: "Mr. Tariqul Islam", color: "yellow", department: "EEE", program: "B.Sc. EEE", semester: "Fall 2026", section: "A" },
  { id: "rt-10", day: "Thursday", timeWindow: "10:00 - 11:30", courseCode: "MGT-201", courseName: "Principles of Marketing", room: "Business Hall B", instructor: "Prof. Dr. Israt Jahan", color: "purple", department: "BBA", program: "BBA", semester: "Fall 2026", section: "A" },
];

const emptyForm = {
  day: "Sunday",
  timeWindow: "08:30 - 10:00",
  courseCode: "CSE-305",
  courseName: "Database Management Systems",
  room: "Room 402",
  instructor: "Dr. Mohammad Rahman",
  department: "CSE",
  program: "B.Sc. CSE",
  semester: "Fall 2026",
  section: "A",
};

const fieldClass =
  "w-full rounded-xl border border-slate-200 px-3 py-2.5 text-xs text-slate-800 focus:outline-hidden focus:border-[#C69234] bg-white font-semibold";
const labelClass = "block font-bold text-slate-700 mb-1";

export default function AdminRoutineView() {
  const [entries, setEntries] = useState<RoutineEntry[]>(initialEntries);
  const [selectedDept, setSelectedDept] = useState("CSE");
  const [selectedProgram, setSelectedProgram] = useState("B.Sc. CSE");
  const [selectedSemester, setSelectedSemester] = useState("Fall 2026");
  const [selectedSection, setSelectedSection] = useState("A");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [editEntry, setEditEntry] = useState<RoutineEntry | null>(null);
  const [deleteEntry, setDeleteEntry] = useState<RoutineEntry | null>(null);
  const [notification, setNotification] = useState<string | null>(null);
  const [formData, setFormData] = useState({ ...emptyForm });

  const showToast = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const visibleEntries = useMemo(
    () =>
      entries.filter(
        (e) =>
          e.department === selectedDept &&
          e.program === selectedProgram &&
          e.semester === selectedSemester &&
          e.section === selectedSection
      ),
    [entries, selectedDept, selectedProgram, selectedSemester, selectedSection]
  );

  const getSlot = (time: string, day: string) =>
    visibleEntries.find((e) => e.day === day && e.timeWindow === time);

  const openCreate = () => {
    setFormData({
      ...emptyForm,
      department: selectedDept,
      program: selectedProgram,
      semester: selectedSemester,
      section: selectedSection,
    });
    setEditEntry(null);
    setIsCreateModalOpen(true);
  };

  const openEdit = (entry: RoutineEntry) => {
    setEditEntry(entry);
    setFormData({
      day: entry.day,
      timeWindow: entry.timeWindow,
      courseCode: entry.courseCode,
      courseName: entry.courseName,
      room: entry.room,
      instructor: entry.instructor,
      department: entry.department,
      program: entry.program,
      semester: entry.semester,
      section: entry.section,
    });
    setIsCreateModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clash = entries.find(
      (en) =>
        en.id !== editEntry?.id &&
        en.day === formData.day &&
        en.timeWindow === formData.timeWindow &&
        en.department === formData.department &&
        en.program === formData.program &&
        en.semester === formData.semester &&
        en.section === formData.section
    );
    if (clash) {
      showToast(
        `Conflict: ${clash.courseCode} already occupies ${formData.day} ${formData.timeWindow} for this section.`
      );
      return;
    }
    if (editEntry) {
      setEntries((prev) =>
        prev.map((en) => (en.id === editEntry.id ? { ...en, ...formData } : en))
      );
      showToast(`Schedule updated for ${formData.courseCode} on ${formData.day}.`);
    } else {
      const colors: RoutineEntry["color"][] = ["blue", "green", "yellow", "purple"];
      setEntries((prev) => [
        ...prev,
        { id: `rt-${Date.now()}`, ...formData, color: colors[prev.length % colors.length] },
      ]);
      showToast(
        `Schedule created for ${formData.courseCode} on ${formData.day} (${formData.timeWindow})!`
      );
    }
    setIsCreateModalOpen(false);
    setEditEntry(null);
  };

  const handleDelete = () => {
    if (!deleteEntry) return;
    setEntries((prev) => prev.filter((en) => en.id !== deleteEntry.id));
    showToast(`${deleteEntry.courseCode} on ${deleteEntry.day} removed from the routine.`);
    setDeleteEntry(null);
  };

  const filters: { label: string; value: string; set: (v: string) => void; options: readonly string[] }[] = [
    { label: "Department", value: selectedDept, set: setSelectedDept, options: DEPARTMENTS },
    { label: "Program", value: selectedProgram, set: setSelectedProgram, options: PROGRAMS },
    { label: "Semester", value: selectedSemester, set: setSelectedSemester, options: SEMESTERS },
    { label: "Section", value: selectedSection, set: setSelectedSection, options: SECTIONS },
  ];

  const formSelects: {
    label: string;
    key: keyof typeof emptyForm;
    options: readonly string[];
    prefix?: string;
  }[] = [
    { label: "Department *", key: "department", options: DEPARTMENTS },
    { label: "Program *", key: "program", options: PROGRAMS },
    { label: "Semester *", key: "semester", options: SEMESTERS },
    { label: "Section *", key: "section", options: SECTIONS, prefix: "Section " },
    { label: "Day of Week *", key: "day", options: CLASS_DAYS },
    { label: "Time Window *", key: "timeWindow", options: TIME_WINDOWS },
  ];

  return (
    <div className="w-full space-y-6">
      {notification && (
        <div className="fixed top-20 right-8 z-50 rounded-2xl bg-emerald-600 text-white px-5 py-3 shadow-lg flex items-center gap-2 text-sm font-bold animate-in fade-in slide-in-from-top-4 duration-200">
          <CheckCircle2 className="w-5 h-5" />
          <span>{notification}</span>
        </div>
      )}

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1E36] tracking-tight">
            Routine Management
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-500 font-medium">
            Weekly master scheduling matrix (Sunday–Thursday) for academic halls and online lectures
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="self-start md:self-auto flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#C69234] hover:bg-[#B87A1E] text-white text-xs sm:text-sm font-bold shadow-2xs transition active:scale-95 cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>Create Schedule</span>
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        {filters.map((f) => (
          <div key={f.label} className="relative inline-flex items-center">
            <select
              aria-label={f.label}
              value={f.value}
              onChange={(e) => f.set(e.target.value)}
              className="appearance-none rounded-xl border border-slate-200 bg-white px-3.5 py-2 pr-8 text-xs font-bold text-slate-700 shadow-2xs hover:border-slate-300 focus:outline-hidden focus:border-[#C69234] cursor-pointer"
            >
              {f.options.map((o) => (
                <option key={o} value={o}>
                  {f.label}: {o}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 pointer-events-none" />
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-slate-200/80 bg-white shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-center border-collapse min-w-[840px]">
            <thead>
              <tr className="bg-slate-50/70 border-b border-slate-100 text-xs font-bold text-slate-700">
                <th className="py-4 px-4 text-left w-36 text-slate-500">Time Window</th>
                {CLASS_DAYS.map((day) => (
                  <th key={day} className="py-4 px-3 w-1/5">
                    {day}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {TIME_WINDOWS.map((tw) => (
                <tr key={tw} className="hover:bg-slate-50/30 transition">
                  <td className="py-4 px-4 text-left font-bold text-xs text-slate-800 whitespace-nowrap">
                    {tw}
                  </td>
                  {CLASS_DAYS.map((day) => {
                    const slot = getSlot(tw, day);
                    if (!slot) {
                      return (
                        <td key={day} className="p-2 sm:p-2.5">
                          <div className="rounded-xl p-4 bg-slate-50/70 border border-slate-100 text-center flex items-center justify-center">
                            <span className="text-xs font-semibold text-slate-400">No Class</span>
                          </div>
                        </td>
                      );
                    }
                    return (
                      <td key={day} className="p-2 sm:p-2.5">
                        <div
                          className={`rounded-xl p-3 border text-center space-y-0.5 hover:shadow-2xs transition ${COLOR_CLASSES[slot.color]}`}
                        >
                          <span className="code block text-xs font-extrabold">{slot.courseCode}</span>
                          <span className="block text-xs font-bold text-slate-900 leading-tight">
                            {slot.courseName}
                          </span>
                          <span className="block text-[11px] font-medium text-slate-500">
                            {slot.room} · Section {slot.section}
                          </span>
                          <span className="block text-[11px] font-semibold text-slate-600">
                            {slot.instructor}
                          </span>
                          <span className="flex items-center justify-center gap-1 pt-1">
                            <button
                              type="button"
                              onClick={() => openEdit(slot)}
                              title={`Edit ${slot.courseCode} schedule`}
                              className="p-1 text-slate-500 hover:text-slate-800 hover:bg-white/70 rounded-md transition cursor-pointer"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeleteEntry(slot)}
                              title={`Delete ${slot.courseCode} schedule`}
                              className="p-1 text-red-500 hover:text-red-700 hover:bg-white/70 rounded-md transition cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </span>
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <DashboardModal
        isOpen={isCreateModalOpen}
        onClose={() => {
          setIsCreateModalOpen(false);
          setEditEntry(null);
        }}
        title={editEntry ? "Edit Timetable Schedule" : "Create Timetable Schedule"}
        subtitle="Reserve lecture hall and allocate weekly time window"
        badge="Scheduling Matrix"
        badgeColor="gold"
        maxWidth="md"
        footerActions={
          <>
            <DashboardButton
              variant="secondary"
              size="sm"
              onClick={() => {
                setIsCreateModalOpen(false);
                setEditEntry(null);
              }}
            >
              Cancel
            </DashboardButton>
            <DashboardButton variant="gold" size="sm" type="submit" form="create-schedule-form">
              {editEntry ? "Save Changes" : "Confirm & Book Hall"}
            </DashboardButton>
          </>
        }
      >
        <form id="create-schedule-form" onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div className="grid grid-cols-2 gap-3">
            {formSelects.map((f) => (
              <div key={f.key}>
                <label className={labelClass}>{f.label}</label>
                <select
                  value={formData[f.key]}
                  onChange={(e) => setFormData({ ...formData, [f.key]: e.target.value })}
                  className={fieldClass}
                >
                  {f.options.map((o) => (
                    <option key={o} value={o}>
                      {f.prefix || ""}
                      {o}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className={labelClass}>Course Code *</label>
              <input
                type="text"
                required
                value={formData.courseCode}
                onChange={(e) => setFormData({ ...formData, courseCode: e.target.value })}
                className={fieldClass}
              />
            </div>
            <div className="col-span-2">
              <label className={labelClass}>Course Name *</label>
              <input
                type="text"
                required
                value={formData.courseName}
                onChange={(e) => setFormData({ ...formData, courseName: e.target.value })}
                className={fieldClass}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>Room / Venue *</label>
              <input
                type="text"
                required
                value={formData.room}
                onChange={(e) => setFormData({ ...formData, room: e.target.value })}
                className={fieldClass}
              />
            </div>
            <div>
              <label className={labelClass}>Faculty Instructor</label>
              <select
                value={formData.instructor}
                onChange={(e) => setFormData({ ...formData, instructor: e.target.value })}
                className={fieldClass}
              >
                {TEACHER_ROSTER.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </form>
      </DashboardModal>

      <DashboardModal
        isOpen={!!deleteEntry}
        onClose={() => setDeleteEntry(null)}
        title="Delete Schedule Entry"
        subtitle={
          deleteEntry ? `${deleteEntry.courseCode} · ${deleteEntry.day} ${deleteEntry.timeWindow}` : undefined
        }
        badge="Destructive Action"
        badgeColor="red"
        maxWidth="sm"
        footerActions={
          <>
            <DashboardButton variant="secondary" size="sm" onClick={() => setDeleteEntry(null)}>
              Cancel
            </DashboardButton>
            <DashboardButton variant="danger" size="sm" onClick={handleDelete}>
              Delete Schedule
            </DashboardButton>
          </>
        }
      >
        <p className="text-xs text-slate-600 leading-relaxed">
          This removes the {deleteEntry?.courseName} class for {deleteEntry?.program} Section{" "}
          {deleteEntry?.section} ({deleteEntry?.semester}) from the weekly routine.
        </p>
      </DashboardModal>
    </div>
  );
}
