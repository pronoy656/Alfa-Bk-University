"use client";

import React, { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Search, User, MapPin, Clock, CheckCircle2, BookOpen, CalendarDays } from "lucide-react";
import { catalogCourses, DEPARTMENTS } from "./studentMockData";

export const ENROLLED_STORAGE_KEY = "alfa-student-enrolled-courses";
const ENROLLED_EVENT = "alfa-student-enrolled-changed";

function subscribeEnrolled(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(ENROLLED_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(ENROLLED_EVENT, onChange);
  };
}

const EMPTY_IDS: string[] = [];
let cachedRaw: string | null = null;
let cachedIds: string[] = EMPTY_IDS;
function getEnrolledSnapshot(): string[] {
  const raw = localStorage.getItem(ENROLLED_STORAGE_KEY);
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    try { cachedIds = raw ? (JSON.parse(raw) as string[]) : EMPTY_IDS; }
    catch { cachedIds = EMPTY_IDS; }
  }
  return cachedIds;
}

/** Course ids enrolled from the catalog in this browser (frontend-only demo state). */
export function useCatalogEnrolledIds(): string[] {
  return useSyncExternalStore(subscribeEnrolled, getEnrolledSnapshot, () => EMPTY_IDS);
}

export default function CourseCatalogView() {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState<string>("All");
  const [credits, setCredits] = useState<string>("All");
  const catalogEnrolledIds = useCatalogEnrolledIds();
  const enrolledIds = useMemo(
    () => Array.from(new Set([
      ...catalogCourses.filter((c) => c.enrolled).map((c) => c.id),
      ...catalogEnrolledIds,
    ])),
    [catalogEnrolledIds]
  );
  const [justEnrolled, setJustEnrolled] = useState<string | null>(null);

  const handleEnroll = (id: string, code: string) => {
    setJustEnrolled(code);
    try {
      const extra = Array.from(new Set([...catalogEnrolledIds, id]));
      localStorage.setItem(ENROLLED_STORAGE_KEY, JSON.stringify(extra));
      window.dispatchEvent(new Event(ENROLLED_EVENT));
    } catch { /* ignore */ }
  };

  const creditOptions = useMemo(
    () => Array.from(new Set(catalogCourses.map((c) => c.credits))).sort((a, b) => a - b),
    []
  );

  const filtered = catalogCourses.filter((c) => {
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q || c.code.toLowerCase().includes(q) || c.title.toLowerCase().includes(q) ||
      c.instructor.toLowerCase().includes(q);
    const matchesDept = department === "All" || c.department === department;
    const matchesCredits = credits === "All" || c.credits === Number(credits);
    return matchesSearch && matchesDept && matchesCredits;
  });

  const myCourses = catalogCourses.filter((c) => enrolledIds.includes(c.id));

  return (
    <div className="w-full space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1E36] tracking-tight">Course Catalog</h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-500 font-medium">
            Browse all courses offered this term and enroll before the add/drop deadline (Oct 30, 2026)
          </p>
        </div>
        <Link href="/dashboard/student/courses"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B1E36] hover:bg-[#162D4E] text-white text-xs font-bold transition self-start sm:self-auto">
          <BookOpen className="w-3.5 h-3.5" />
          My Courses ({myCourses.length} enrolled · {myCourses.reduce((s, c) => s + c.credits, 0).toFixed(1)} credits)
        </Link>
      </div>

      {justEnrolled && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center justify-between gap-3">
          <span className="flex items-center gap-2 text-xs font-semibold">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            Enrolled in {justEnrolled}. It now appears under My Courses.
          </span>
          <Link href="/dashboard/student/courses" className="text-xs font-bold underline shrink-0">View My Courses →</Link>
        </div>
      )}

      {/* Search & filters */}
      <div className="flex flex-col lg:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by course code, title or instructor…"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-800 focus:outline-hidden focus:border-[#C69234]"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {["All", ...DEPARTMENTS].map((d) => (
            <button key={d} type="button" onClick={() => setDepartment(d)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                department === d
                  ? "bg-[#C69234] text-white shadow-2xs"
                  : "bg-white text-slate-700 border border-slate-200/80 hover:bg-slate-50"
              }`}>
              {d === "All" ? "All Departments" : d}
            </button>
          ))}
          <select
            value={credits}
            onChange={(e) => setCredits(e.target.value)}
            aria-label="Filter by credits"
            className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 cursor-pointer"
          >
            <option value="All">All Credits</option>
            {creditOptions.map((cr) => (
              <option key={cr} value={cr}>{cr.toFixed(1)} Credits</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((c) => {
          const isEnrolled = enrolledIds.includes(c.id);
          return (
            <div key={c.id}
              className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-2xs hover:border-slate-300 transition flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
                    {c.code} · {c.credits.toFixed(1)} Credits
                  </span>
                  {isEnrolled ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-1 text-[11px] font-bold">
                      <CheckCircle2 className="w-3 h-3" /> Enrolled
                    </span>
                  ) : (
                    <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold border ${
                      c.status === "Active"
                        ? "bg-blue-50 text-blue-700 border-blue-200"
                        : c.status === "Full"
                        ? "bg-red-50 text-red-700 border-red-200"
                        : "bg-amber-50 text-amber-800 border-amber-200"
                    }`}>
                      {c.status}
                    </span>
                  )}
                </div>

                <div>
                  <h2 className="text-base font-bold text-slate-900 leading-snug">{c.title}</h2>
                  <p className="text-[11px] font-bold text-[#C69234] uppercase tracking-wider mt-0.5">
                    {c.department} Department · {c.section}
                  </p>
                </div>

                <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">{c.description}</p>

                <div className="space-y-1.5 text-xs text-slate-600 pt-1">
                  <p className="flex items-center gap-1.5"><User className="w-3.5 h-3.5 text-slate-400" /> {c.instructor}</p>
                  <p className="flex items-center gap-1.5"><CalendarDays className="w-3.5 h-3.5 text-slate-400" /> {c.semester}</p>
                  <p className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-slate-400" /> {c.schedule}</p>
                  <p className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-slate-400" /> {c.room}</p>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                {isEnrolled ? (
                  <>
                    <span className="text-[11px] font-semibold text-emerald-600">In My Courses</span>
                    <Link href={`/dashboard/student/courses/${c.id}`}
                      className="text-xs font-bold text-[#0B1E36] hover:text-[#C69234] transition">
                      Access Courseware →
                    </Link>
                  </>
                ) : c.status === "Active" ? (
                  <button type="button" onClick={() => handleEnroll(c.id, c.code)}
                    className="w-full py-2.5 rounded-xl bg-[#C69234] hover:bg-[#B87A1E] text-white text-xs font-bold transition active:scale-95 cursor-pointer">
                    Enroll in {c.code}
                  </button>
                ) : (
                  <button type="button" disabled
                    className="w-full py-2.5 rounded-xl bg-slate-100 text-slate-400 text-xs font-bold cursor-not-allowed">
                    {c.status === "Full" ? "Section Full" : "Enrollment Opens Next Term"}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="bg-white rounded-2xl border border-slate-200/80 p-10 text-center text-xs text-slate-400">
          No courses match your search and filters.
        </div>
      )}
    </div>
  );
}
