"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { User, CheckCircle2, Clock, MapPin } from "lucide-react";
import {
  catalogCourses,
  enrolledCourses,
  type CatalogCourse,
} from "@/components/dashboard/student-dashboard/studentMockData";
import { useCatalogEnrolledIds } from "@/components/dashboard/student-dashboard/CourseCatalogView";

export default function StudentCoursesPage() {
  // Include courses enrolled from the Course Catalog in this browser.
  const catalogEnrolledIds = useCatalogEnrolledIds();
  const courses: CatalogCourse[] = useMemo(
    () => [
      ...enrolledCourses,
      ...catalogCourses.filter((c) => catalogEnrolledIds.includes(c.id) && !c.enrolled),
    ],
    [catalogEnrolledIds]
  );

  const totalCredits = courses.reduce((sum, c) => sum + c.credits, 0);

  return (
    <div className="w-full space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1E36] tracking-tight">
            My Enrolled Courses
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-500 font-medium">
            Fall 2026 Academic Term · {courses.length} active courses ({totalCredits.toFixed(1)} Total Credit Hours)
          </p>
        </div>
        <Link
          href="/dashboard/student/catalog"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#C69234] hover:bg-[#B87A1E] text-white text-xs font-bold transition self-start sm:self-auto"
        >
          Browse Course Catalog →
        </Link>
      </div>

      <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {courses.map((c) => (
          <div
            key={c.code}
            className="w-full bg-white rounded-2xl border border-slate-200/80 p-6 shadow-2xs hover:border-slate-300 hover:shadow-xs transition flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="rounded-full bg-slate-100 px-3 py-1 font-bold text-slate-700">
                  {c.code} · {c.credits.toFixed(1)} Credits
                </span>
                <span className="text-[11px] font-medium text-slate-400">
                  {c.lastActive ?? "Just enrolled"}
                </span>
              </div>

              <Link href={`/dashboard/student/courses/${c.id}`}>
                <h2 className="text-base font-bold text-slate-900 mt-4 group-hover:text-[#C69234] transition leading-snug">
                  {c.title}
                </h2>
              </Link>
              <p className="text-[11px] font-bold text-[#C69234] uppercase tracking-wider mt-0.5">
                {c.department} · {c.section} · {c.semester}
              </p>

              <p className="text-xs text-slate-500 mt-2 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-slate-400" />
                <span>{c.instructor}</span>
              </p>
              <p className="text-xs text-slate-500 mt-1 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                <span>{c.schedule}</span>
              </p>
              <p className="text-xs text-slate-500 mt-1 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                <span>{c.room}</span>
              </p>

              <div className="mt-6">
                <div className="flex items-center justify-between text-xs mb-1.5 font-medium">
                  <span className="text-slate-400">Syllabus Covered</span>
                  <span className="font-bold text-slate-800">{c.progress ?? 0}%</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-[#C69234] h-full rounded-full transition-all duration-500"
                    style={{ width: `${c.progress ?? 0}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Enrolled · {c.status}
              </span>
              <Link
                href={`/dashboard/student/courses/${c.id}`}
                className="font-bold text-[#0B1E36] hover:text-[#C69234] transition"
              >
                Access Courseware →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
