"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { STUDENTS, TEACHER_COURSES, courseByCode, courseLabel } from "./teacherData";

type AttendanceStatus = "present" | "late" | "absent";

interface AttendancePanelProps {
  fixedCourseCode?: string;
  showHeading?: boolean;
}

const INITIAL_STATUS: Record<string, AttendanceStatus> = {
  "STU-2024-0451": "present",
  "STU-2024-0452": "present",
  "STU-2024-0453": "late",
  "STU-2024-0454": "present",
  "STU-2024-0455": "absent",
  "STU-2024-0456": "present",
  "STU-2024-0457": "present",
  "STU-2024-0458": "late",
};

const STATUS_STYLE: Record<AttendanceStatus, string> = {
  present: "bg-emerald-50 text-emerald-700",
  late: "bg-amber-50 text-amber-700",
  absent: "bg-red-50 text-red-700",
};

export default function AttendancePanel({
  fixedCourseCode,
  showHeading = true,
}: AttendancePanelProps) {
  const [selectedCourseCode, setSelectedCourseCode] = useState(fixedCourseCode ?? "CSE-305");
  const [selectedSession, setSelectedSession] = useState("Today — Oct 8, 2026 (09:00 AM)");
  const [statuses, setStatuses] = useState<Record<string, AttendanceStatus>>(INITIAL_STATUS);
  const [notice, setNotice] = useState("");

  const course = courseByCode(selectedCourseCode);
  const counts = {
    present: STUDENTS.filter((s) => statuses[s.id] === "present").length,
    late: STUDENTS.filter((s) => statuses[s.id] === "late").length,
    absent: STUDENTS.filter((s) => statuses[s.id] === "absent").length,
  };

  const cycleStatus = (studentId: string) => {
    setStatuses((prev) => {
      const current = prev[studentId] ?? "present";
      const next: AttendanceStatus =
        current === "present" ? "late" : current === "late" ? "absent" : "present";
      return { ...prev, [studentId]: next };
    });
    setNotice("");
  };

  const setStatus = (studentId: string, status: AttendanceStatus) => {
    setStatuses((prev) => ({ ...prev, [studentId]: status }));
    setNotice("");
  };

  const handleSave = () => {
    setNotice(
      `Attendance saved for ${selectedCourseCode} · ${course.section} (${selectedSession}): ${counts.present} present, ${counts.late} late, ${counts.absent} absent of ${STUDENTS.length} shown students.`
    );
  };

  return (
    <div className="space-y-6">
      {showHeading && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Attendance Log & Roster
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-slate-500">
              Record lecture presence, track leaves, and review semester eligibility
            </p>
          </div>
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#C69234] hover:bg-[#B87A1E] px-4 py-2.5 text-xs font-bold text-white shadow-2xs transition cursor-pointer self-start sm:self-auto"
          >
            Save Attendance
          </button>
        </div>
      )}

      {notice && (
        <div className="flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-800">
          <CheckCircle2 className="h-4 w-4 shrink-0" /> {notice}
        </div>
      )}

      <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs flex flex-col sm:flex-row items-center gap-3">
        <div className="w-full sm:w-1/2">
          <label className="block text-[11px] font-semibold text-slate-500 mb-1">
            Course Section
          </label>
          {fixedCourseCode ? (
            <p className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs font-semibold text-slate-800">
              {courseLabel(course)} · {course.section}
            </p>
          ) : (
            <select
              value={selectedCourseCode}
              onChange={(e) => {
                setSelectedCourseCode(e.target.value);
                setNotice("");
              }}
              className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs text-slate-800"
            >
              {TEACHER_COURSES.map((c) => (
                <option key={c.code} value={c.code}>
                  {courseLabel(c)} · {c.section}
                </option>
              ))}
            </select>
          )}
        </div>
        <div className="w-full sm:w-1/2">
          <label className="block text-[11px] font-semibold text-slate-500 mb-1">
            Session Date & Time
          </label>
          <select
            value={selectedSession}
            onChange={(e) => {
              setSelectedSession(e.target.value);
              setNotice("");
            }}
            className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs text-slate-800"
          >
            <option>Today — Oct 8, 2026 (09:00 AM)</option>
            <option>Oct 6, 2026 (09:00 AM)</option>
            <option>Oct 1, 2026 (09:00 AM)</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {(
          [
            ["Present", counts.present, "text-emerald-600"],
            ["Late", counts.late, "text-amber-600"],
            ["Absent", counts.absent, "text-red-500"],
          ] as const
        ).map(([label, value, cls]) => (
          <div key={label} className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs">
            <span className="text-[11px] font-medium text-slate-500">{label}</span>
            <div className={`mt-1 text-2xl font-extrabold ${cls}`}>{value}</div>
            <span className="text-[10px] text-slate-400">of {STUDENTS.length} shown students</span>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-slate-200/80 bg-white overflow-hidden shadow-2xs">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold uppercase tracking-wider text-[10px]">
            <tr>
              <th className="py-3.5 px-4">Student Name</th>
              <th className="py-3.5 px-4">Student ID</th>
              <th className="py-3.5 px-4">Section</th>
              <th className="py-3.5 px-4">Attendance Status</th>
              <th className="py-3.5 px-4 text-right">Mark As</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {STUDENTS.map((st) => {
              const status = statuses[st.id] ?? "present";
              return (
                <tr key={st.id} className="hover:bg-slate-50/50">
                  <td className="py-3 px-4 font-bold text-slate-900">{st.name}</td>
                  <td className="py-3 px-4 text-slate-500">{st.id}</td>
                  <td className="py-3 px-4 text-slate-500">{course.section}</td>
                  <td className="py-3 px-4">
                    <button
                      type="button"
                      onClick={() => cycleStatus(st.id)}
                      title="Click to cycle Present → Late → Absent"
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold cursor-pointer ${STATUS_STYLE[status]}`}
                    >
                      {status.toUpperCase()}
                    </button>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="inline-flex items-center gap-1">
                      {(["present", "late", "absent"] as AttendanceStatus[]).map((v) => (
                        <button
                          key={v}
                          type="button"
                          onClick={() => setStatus(st.id, v)}
                          className={`px-2 py-1 rounded-lg text-[10px] font-bold capitalize transition cursor-pointer ${
                            status === v
                              ? "bg-slate-900 text-white"
                              : "border border-slate-200 text-slate-500 hover:bg-slate-50"
                          }`}
                        >
                          {v}
                        </button>
                      ))}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {!showHeading && (
          <div className="p-4 border-t border-slate-100 flex justify-end">
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#C69234] hover:bg-[#B87A1E] px-4 py-2.5 text-xs font-bold text-white shadow-2xs transition cursor-pointer"
            >
              Save Attendance
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
