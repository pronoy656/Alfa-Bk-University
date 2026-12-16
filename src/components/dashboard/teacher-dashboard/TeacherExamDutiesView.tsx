"use client";

import React, { useMemo, useState } from "react";
import {
  ClipboardCheck,
  Calendar,
  Clock,
  MapPin,
  Users,
  ShieldCheck,
  Award,
} from "lucide-react";

type ExamType =
  | "Midterm"
  | "Final"
  | "Practical-Viva"
  | "Supplementary"
  | "Quiz";

interface ExamDuty {
  id: string;
  courseCode: string;
  courseTitle: string;
  examType: ExamType;
  date: string;
  time: string;
  venue: string;
  role: "Chief Invigilator" | "Assistant Invigilator";
  students: number;
  totalMarks: number;
  status: "Scheduled" | "Completed";
}

const examDuties: ExamDuty[] = [
  {
    id: "duty-1",
    courseCode: "CSE-305",
    courseTitle: "Database Management Systems",
    examType: "Midterm",
    date: "Thursday, Oct 15, 2026",
    time: "10:00 AM - 11:30 AM",
    venue: "Exam Hall A",
    role: "Chief Invigilator",
    students: 45,
    totalMarks: 30,
    status: "Completed",
  },
  {
    id: "duty-2",
    courseCode: "CSE-311",
    courseTitle: "Software Engineering",
    examType: "Quiz",
    date: "Sunday, Oct 18, 2026",
    time: "11:00 AM - 11:30 AM",
    venue: "Room 204",
    role: "Assistant Invigilator",
    students: 38,
    totalMarks: 10,
    status: "Completed",
  },
  {
    id: "duty-3",
    courseCode: "CSE-305",
    courseTitle: "Database Management Systems",
    examType: "Final",
    date: "Sunday, Dec 20, 2026",
    time: "09:30 AM - 12:30 PM",
    venue: "Exam Hall A (Wing 3)",
    role: "Chief Invigilator",
    students: 42,
    totalMarks: 100,
    status: "Scheduled",
  },
  {
    id: "duty-4",
    courseCode: "CSE-311",
    courseTitle: "Software Engineering",
    examType: "Final",
    date: "Monday, Dec 21, 2026",
    time: "02:00 PM - 05:00 PM",
    venue: "Auditorium West",
    role: "Assistant Invigilator",
    students: 38,
    totalMarks: 100,
    status: "Scheduled",
  },
  {
    id: "duty-5",
    courseCode: "CSE-315",
    courseTitle: "Computer Networks",
    examType: "Practical-Viva",
    date: "Tuesday, Dec 22, 2026",
    time: "09:30 AM - 12:30 PM",
    venue: "Room 402 & 404",
    role: "Assistant Invigilator",
    students: 41,
    totalMarks: 50,
    status: "Scheduled",
  },
  {
    id: "duty-6",
    courseCode: "CSE-320",
    courseTitle: "Web Development",
    examType: "Supplementary",
    date: "Thursday, Dec 24, 2026",
    time: "10:00 AM - 01:00 PM",
    venue: "Exam Hall B",
    role: "Chief Invigilator",
    students: 18,
    totalMarks: 100,
    status: "Scheduled",
  },
];

const typeFilters: Array<"All Exam Types" | ExamType> = [
  "All Exam Types",
  "Midterm",
  "Final",
  "Practical-Viva",
  "Supplementary",
  "Quiz",
];

export default function TeacherExamDutiesView() {
  const [selectedType, setSelectedType] =
    useState<(typeof typeFilters)[number]>("All Exam Types");

  const filteredDuties = useMemo(
    () =>
      examDuties.filter(
        (duty) =>
          selectedType === "All Exam Types" || duty.examType === selectedType
      ),
    [selectedType]
  );

  const scheduledCount = examDuties.filter(
    (duty) => duty.status === "Scheduled"
  ).length;
  const chiefCount = examDuties.filter(
    (duty) => duty.role === "Chief Invigilator"
  ).length;
  const assistantCount = examDuties.length - chiefCount;

  const stats = [
    { label: "Total Duties", value: examDuties.length, icon: ClipboardCheck },
    { label: "Upcoming Duties", value: scheduledCount, icon: Calendar },
    { label: "Chief Invigilator", value: chiefCount, icon: ShieldCheck },
    { label: "Assistant Invigilator", value: assistantCount, icon: Users },
  ];

  return (
    <div className="w-full space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1E36] tracking-tight">
          Exam Duties
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-slate-500 font-medium">
          Invigilation assignments given to you by the examination office
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-2xs"
          >
            <stat.icon className="w-5 h-5 text-[#C69234]" />
            <p className="mt-3 text-2xl font-black text-slate-900">
              {stat.value}
            </p>
            <p className="text-xs font-medium text-slate-500">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {typeFilters.map((type) => {
          const isSelected = selectedType === type;
          return (
            <button
              key={type}
              type="button"
              onClick={() => setSelectedType(type)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition cursor-pointer ${
                isSelected
                  ? "bg-[#0B1E36] text-white shadow-xs"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900"
              }`}
            >
              {type}
            </button>
          );
        })}
      </div>

      <div className="space-y-4">
        {filteredDuties.map((duty) => (
          <div
            key={duty.id}
            className="rounded-3xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-2xs"
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-amber-50 text-amber-800 border border-amber-200/60 px-2.5 py-0.5 text-[11px] font-bold">
                    {duty.courseCode}
                  </span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                    {duty.examType}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      duty.status === "Scheduled"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {duty.status}
                  </span>
                </div>
                <h3 className="mt-2.5 text-sm sm:text-base font-bold text-slate-900">
                  {duty.courseTitle}
                </h3>
              </div>
              <span className="inline-flex self-start items-center gap-1.5 rounded-xl bg-[#0B1E36] px-3 py-1.5 text-[11px] font-bold text-white">
                <ShieldCheck className="h-3.5 w-3.5 text-[#C69234]" />
                {duty.role}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 md:grid-cols-5 gap-4 border-t border-slate-100 pt-4 text-xs">
              <div className="space-y-1">
                <span className="flex items-center gap-1 text-slate-400 font-semibold uppercase text-[10px]">
                  <Calendar className="h-3 w-3" /> Date
                </span>
                <span className="font-semibold text-slate-800 block">
                  {duty.date}
                </span>
              </div>
              <div className="space-y-1">
                <span className="flex items-center gap-1 text-slate-400 font-semibold uppercase text-[10px]">
                  <Clock className="h-3 w-3" /> Time
                </span>
                <span className="font-semibold text-slate-800 block">
                  {duty.time}
                </span>
              </div>
              <div className="space-y-1">
                <span className="flex items-center gap-1 text-slate-400 font-semibold uppercase text-[10px]">
                  <MapPin className="h-3 w-3" /> Venue
                </span>
                <span className="font-semibold text-slate-800 block">
                  {duty.venue}
                </span>
              </div>
              <div className="space-y-1">
                <span className="flex items-center gap-1 text-slate-400 font-semibold uppercase text-[10px]">
                  <Users className="h-3 w-3" /> Students
                </span>
                <span className="font-semibold text-slate-800 block">
                  {duty.students} candidates
                </span>
              </div>
              <div className="space-y-1">
                <span className="flex items-center gap-1 text-slate-400 font-semibold uppercase text-[10px]">
                  <Award className="h-3 w-3" /> Total Marks
                </span>
                <span className="font-semibold text-slate-800 block">
                  {duty.totalMarks} marks
                </span>
              </div>
            </div>
          </div>
        ))}

        {filteredDuties.length === 0 && (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center text-slate-500">
            <p className="text-sm font-semibold">
              No exam duties of this type are assigned to you.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
