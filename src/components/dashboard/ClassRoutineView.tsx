"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Calendar as CalendarIcon, Clock, MapPin, User, BookOpen, ChevronLeft, ChevronRight, X,
} from "lucide-react";
import {
  routineSchedule,
  routineTimeSlots,
  WEEK_DAYS,
  type RoutineSlot,
} from "@/components/dashboard/student-dashboard/studentMockData";

const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export default function ClassRoutineView() {
  const [viewMode, setViewMode] = useState<"daily" | "weekly" | "monthly">("weekly");
  const [selectedSlot, setSelectedSlot] = useState<RoutineSlot | null>(null);
  const [selectedDay, setSelectedDay] = useState<(typeof WEEK_DAYS)[number]>("Sunday");
  // Monthly view starts at October 2026 (current month of the Fall 2026 term mock).
  const [monthCursor, setMonthCursor] = useState({ year: 2026, month: 9 }); // month: 0-based

  const getSlot = (day: string, time: string) =>
    routineSchedule.find((s) => s.day === day && s.time === time);

  const monthCells = useMemo(() => {
    const { year, month } = monthCursor;
    const first = new Date(year, month, 1);
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells: Array<{ date: number | null; dayName: string }> = [];
    for (let i = 0; i < first.getDay(); i++) cells.push({ date: null, dayName: "" });
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push({ date: d, dayName: DAY_NAMES[new Date(year, month, d).getDay()] });
    }
    return cells;
  }, [monthCursor]);

  const monthLabel = new Date(monthCursor.year, monthCursor.month, 1).toLocaleDateString("en-US", {
    month: "long", year: "numeric",
  });

  const shiftMonth = (delta: number) =>
    setMonthCursor((prev) => {
      const next = new Date(prev.year, prev.month + delta, 1);
      return { year: next.getFullYear(), month: next.getMonth() };
    });

  const dailySlots = routineSchedule
    .filter((s) => s.day === selectedDay)
    .sort((a, b) => routineTimeSlots.indexOf(a.time) - routineTimeSlots.indexOf(b.time));

  return (
    <div className="w-full space-y-6">
      <div className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">Class Routine</h1>
          <p className="text-xs sm:text-sm text-slate-500 font-normal mt-1">
            Your scheduled academic routine for Fall semester 2026 · Sunday to Thursday
          </p>
        </div>

        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl self-start sm:self-auto shadow-2xs border border-slate-200/60">
          {(["daily", "weekly", "monthly"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setViewMode(mode)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition cursor-pointer ${
                viewMode === mode ? "bg-white text-slate-900 shadow-xs" : "text-slate-500 hover:text-slate-800"
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      {viewMode === "weekly" && (
        <div className="w-full bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden">
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[840px] border-collapse table-fixed">
              <thead>
                <tr className="border-b border-slate-200 bg-white">
                  <th className="w-24 sm:w-28 py-4 px-3 text-center text-[11px] font-bold text-slate-400 uppercase tracking-wider">TIME</th>
                  {WEEK_DAYS.map((day) => (
                    <th key={day} className="py-4 px-3 text-center text-xs sm:text-sm font-bold text-slate-800 border-l border-slate-100">
                      {day}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {routineTimeSlots.map((time) => (
                  <tr key={time} className="h-28">
                    <td className="py-3 px-2 text-center text-[11px] font-semibold text-slate-500 align-top pt-4 whitespace-nowrap bg-slate-50/30">
                      {time}
                    </td>
                    {WEEK_DAYS.map((day) => {
                      const slot = getSlot(day, time);
                      return (
                        <td key={`${day}-${time}`} className="p-1.5 border-l border-slate-100 align-top h-28">
                          {slot ? (
                            <button
                              type="button"
                              onClick={() => setSelectedSlot(slot)}
                              className={`w-full h-full min-h-[96px] rounded-xl p-3 text-left text-white shadow-2xs transition-all duration-150 transform hover:-translate-y-0.5 hover:shadow-md flex flex-col justify-between cursor-pointer ${slot.bgColor}`}
                            >
                              <div>
                                <span className="font-extrabold text-xs tracking-tight block">{slot.subject}</span>
                                <p className="text-[10px] text-white/80 font-medium mt-0.5">
                                  {slot.code} · {slot.instructor}
                                </p>
                              </div>
                              <span className={`text-[10px] font-bold ${slot.roomColor || "text-white/90"}`}>{slot.room}</span>
                            </button>
                          ) : (
                            <div className="w-full h-full min-h-[96px] rounded-xl hover:bg-slate-50/50 transition-colors" />
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {viewMode === "daily" && (
        <div className="w-full bg-white rounded-2xl border border-slate-200/90 p-6 shadow-2xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <CalendarIcon className="w-4 h-4 text-[#D5A754]" />
              <span>{selectedDay}&apos;s Class Schedule</span>
            </h2>
            <span className="text-xs font-semibold text-slate-500">{dailySlots.length} classes scheduled</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {WEEK_DAYS.map((day) => (
              <button key={day} type="button" onClick={() => setSelectedDay(day)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                  selectedDay === day
                    ? "bg-[#0B1E36] text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}>
                {day}
              </button>
            ))}
          </div>
          <div className="divide-y divide-slate-100">
            {dailySlots.map((slot, idx) => (
              <div key={idx} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0 ${slot.bgColor}`}>
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">{slot.subject} ({slot.code})</h3>
                    <p className="text-xs text-slate-500 mt-0.5">{slot.instructor} · {slot.room} · {slot.type}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 self-end sm:self-auto">
                  <span className="text-xs font-bold text-[#C58B24] bg-amber-50 px-3 py-1 rounded-full">{slot.time}</span>
                  <button type="button" onClick={() => setSelectedSlot(slot)}
                    className="text-xs font-semibold text-slate-600 hover:text-slate-900 border border-slate-200 px-3 py-1 rounded-lg hover:bg-slate-50 transition cursor-pointer">
                    Details
                  </button>
                </div>
              </div>
            ))}
            {dailySlots.length === 0 && (
              <p className="py-8 text-center text-xs text-slate-400">No classes scheduled on {selectedDay}.</p>
            )}
          </div>
        </div>
      )}

      {viewMode === "monthly" && (
        <div className="w-full bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-6 shadow-2xs space-y-4">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <CalendarIcon className="w-4 h-4 text-[#D5A754]" /> {monthLabel}
            </h2>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => shiftMonth(-1)} aria-label="Previous month"
                className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600 cursor-pointer">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button type="button" onClick={() => shiftMonth(1)} aria-label="Next month"
                className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600 cursor-pointer">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
          <p className="text-xs text-slate-500">
            Classes repeat weekly, Sunday to Thursday. Friday and Saturday are the weekend.
          </p>
          <div className="overflow-x-auto">
            <div className="grid grid-cols-7 gap-1.5 min-w-[760px]">
              {DAY_NAMES.map((d) => (
                <div key={d} className={`text-center text-[11px] font-bold uppercase tracking-wider py-2 ${
                  d === "Friday" || d === "Saturday" ? "text-slate-300" : "text-slate-500"
                }`}>
                  {d.slice(0, 3)}
                </div>
              ))}
              {monthCells.map((cell, i) => {
                if (cell.date === null) return <div key={`blank-${i}`} />;
                const isWeekend = cell.dayName === "Friday" || cell.dayName === "Saturday";
                const slots = isWeekend ? [] : routineSchedule.filter((s) => s.day === cell.dayName);
                return (
                  <div key={cell.date}
                    className={`min-h-[104px] rounded-xl border p-2 space-y-1 ${
                      isWeekend ? "border-slate-100 bg-slate-50/60" : "border-slate-200/80 bg-white"
                    }`}>
                    <span className={`text-xs font-black ${isWeekend ? "text-slate-300" : "text-slate-800"}`}>
                      {cell.date}
                    </span>
                    {isWeekend ? (
                      <span className="block text-[10px] font-semibold text-slate-300">Weekend</span>
                    ) : (
                      slots.map((slot) => (
                        <button key={`${slot.code}-${slot.time}`} type="button" onClick={() => setSelectedSlot(slot)}
                          className={`block w-full text-left rounded-md px-1.5 py-1 text-white cursor-pointer ${slot.bgColor}`}>
                          <span className="block text-[10px] font-bold leading-tight">{slot.code}</span>
                          <span className="block text-[9px] text-white/80 leading-tight">{slot.time} · {slot.room}</span>
                        </button>
                      ))
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {selectedSlot && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-[2px] z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white rounded-2xl p-6 shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <span className="text-xs font-bold text-[#D5A754] uppercase tracking-wider">
                {selectedSlot.code} · {selectedSlot.type}
              </span>
              <button type="button" onClick={() => setSelectedSlot(null)} aria-label="Close"
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg hover:bg-slate-100 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <h3 className="text-xl font-black text-slate-900 mt-3">{selectedSlot.subject}</h3>
            <div className="mt-4 space-y-2.5 text-xs text-slate-600">
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                <span>{selectedSlot.day}, {selectedSlot.time} (90 mins)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <User className="w-4 h-4 text-slate-400 shrink-0" />
                <span>Instructor: {selectedSlot.instructor}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                <span>Location: {selectedSlot.room} (Faculty Campus)</span>
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-end gap-2">
              <button type="button" onClick={() => setSelectedSlot(null)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-100 transition cursor-pointer">
                Close
              </button>
              <Link
                href={`/dashboard/student/courses/${selectedSlot.code.toLowerCase()}?tab=Materials`}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-[#0B1E36] hover:bg-[#162D4E] text-white transition"
              >
                Course Materials
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
