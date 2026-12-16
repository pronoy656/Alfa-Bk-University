"use client";

import React from "react";
import { Calendar, Clock, MapPin, Users } from "lucide-react";
import { WEEK_DAYS } from "@/components/dashboard/teacher-dashboard/teacherData";

interface RoutineSlot {
  courseCode: string;
  title: string;
  section: string;
  time: string;
  room: string;
  type: "Lecture" | "Lab" | "Office Hours";
}

// Weekly teaching routine, Sunday–Thursday (university working days).
const SCHEDULE: Record<string, RoutineSlot[]> = {
  Sunday: [
    { courseCode: "CSE-305", title: "Database Management Systems", section: "Section A", time: "09:00 - 10:30 AM", room: "Room 302", type: "Lecture" },
    { courseCode: "CSE-315", title: "Computer Networks", section: "Section A", time: "11:00 - 12:30 PM", room: "Lab 3", type: "Lecture" },
  ],
  Monday: [
    { courseCode: "CSE-311", title: "Software Engineering", section: "Section B", time: "09:00 - 10:30 AM", room: "Room 204", type: "Lecture" },
    { courseCode: "CSE-201", title: "Data Structures", section: "Section C", time: "02:00 - 03:30 PM", room: "Auditorium B", type: "Lecture" },
  ],
  Tuesday: [
    { courseCode: "CSE-305", title: "Database Management Systems", section: "Section A", time: "09:00 - 10:30 AM", room: "Room 302", type: "Lecture" },
    { courseCode: "CSE-305", title: "Database Management Systems Lab", section: "Section A", time: "11:00 AM - 01:00 PM", room: "Software Lab 2", type: "Lab" },
  ],
  Wednesday: [
    { courseCode: "CSE-315", title: "Computer Networks", section: "Section A", time: "09:00 - 10:30 AM", room: "Lab 3", type: "Lecture" },
    { courseCode: "CSE-311", title: "Software Engineering", section: "Section B", time: "11:00 - 12:30 PM", room: "Room 204", type: "Lecture" },
  ],
  Thursday: [
    { courseCode: "CSE-201", title: "Data Structures", section: "Section C", time: "09:00 - 10:30 AM", room: "Auditorium B", type: "Lecture" },
    { courseCode: "—", title: "Faculty Office Consultation Hours", section: "All Sections", time: "11:00 AM - 01:00 PM", room: "Faculty Office 412", type: "Office Hours" },
  ],
};

export default function TeacherRoutinePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Faculty Class Routine
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-slate-500">
          Weekly timetable (Sunday–Thursday), laboratory sessions, and student consultation
          hours
        </p>
      </div>

      <div className="space-y-4">
        {WEEK_DAYS.map((day) => (
          <div
            key={day}
            className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs"
          >
            <h3 className="text-sm font-bold text-slate-900 pb-3 border-b border-slate-100 flex items-center gap-2">
              <Calendar className="h-4 w-4 text-[#C69234]" />
              {day}
              <span className="text-[11px] font-medium text-slate-400">
                {SCHEDULE[day].length} sessions
              </span>
            </h3>

            <div className="mt-3 divide-y divide-slate-100">
              {SCHEDULE[day].map((s, i) => (
                <div
                  key={i}
                  className="py-3 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                      {s.title}
                      {s.courseCode !== "—" && (
                        <span className="ml-2 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
                          {s.courseCode}
                        </span>
                      )}
                    </h4>
                    <div className="mt-1 flex flex-wrap items-center gap-3 text-[11px] text-slate-500">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3 text-slate-400" />
                        {s.time}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3 w-3 text-slate-400" />
                        {s.room}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="h-3 w-3 text-slate-400" />
                        {s.section}
                      </span>
                    </div>
                  </div>
                  <span className="self-start sm:self-auto rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-semibold text-slate-700">
                    {s.type}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
