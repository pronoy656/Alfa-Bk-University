"use client";

import { useState } from "react";
import {
  Calendar, Clock, MapPin, FileText, Download, AlertCircle, Printer, X, User,
} from "lucide-react";
import {
  studentExams,
  studentProfile,
  EXAM_TYPES,
  type ExamType,
  type StudentExam,
} from "@/components/dashboard/student-dashboard/studentMockData";

export default function ExamRoutineView() {
  const [activeTab, setActiveTab] = useState<ExamType>("Midterm");
  const [selectedExam, setSelectedExam] = useState<StudentExam | null>(null);
  const [showAdmitCard, setShowAdmitCard] = useState(false);

  const filteredExams = studentExams.filter((e) => e.type === activeTab);
  // Admit card lists the written examinations (midterm + final) for the term.
  const admitExams = studentExams.filter((e) => e.type === "Final");

  return (
    <div className="w-full space-y-6">
      <div className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">Exam Routine</h1>
          <p className="text-xs sm:text-sm text-slate-500 font-normal mt-1">
            Schedule of midterms, finals, practicals/viva, supplementary and quizzes for Fall 2026
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowAdmitCard(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B1E36] hover:bg-[#162D4E] text-white text-xs font-bold shadow-xs transition cursor-pointer self-start sm:self-auto"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Download Admit Card</span>
        </button>
      </div>

      <div className="w-full border-b border-slate-200 flex flex-wrap items-center gap-6 sm:gap-8 pt-1">
        {EXAM_TYPES.map((type) => (
          <button
            key={type}
            type="button"
            onClick={() => setActiveTab(type)}
            className={`pb-3 text-xs sm:text-sm transition-colors relative cursor-pointer ${
              activeTab === type
                ? "font-bold text-[#D5A754]"
                : "font-semibold text-slate-500 hover:text-slate-800"
            }`}
          >
            <span>{type === "Practical-Viva" ? "Practical / Viva" : `${type} Exam`}</span>
            {activeTab === type && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#D5A754] rounded-full" />
            )}
          </button>
        ))}
      </div>

      <div className="w-full bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
        <div className="w-full overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[820px]">
            <thead>
              <tr className="border-b border-slate-200 bg-white">
                {["COURSE", "DATE", "TIME", "ROOM", "YOUR SEAT"].map((h) => (
                  <th key={h} className="py-4 px-6 text-[11px] font-bold text-slate-400 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredExams.map((exam) => (
                <tr
                  key={exam.id}
                  onClick={() => setSelectedExam(exam)}
                  className="hover:bg-slate-50/70 transition-colors cursor-pointer group"
                >
                  <td className="py-4 px-6 align-middle">
                    <div className="font-bold text-sm text-slate-900 group-hover:text-blue-700 transition-colors">{exam.course}</div>
                    <div className="text-xs text-slate-400 mt-0.5 font-medium">{exam.code} · {exam.type}</div>
                  </td>
                  <td className="py-4 px-6 align-middle text-xs font-semibold text-slate-700 whitespace-nowrap">{exam.date}</td>
                  <td className="py-4 px-6 align-middle text-xs font-semibold text-slate-700 whitespace-nowrap">{exam.time}</td>
                  <td className="py-4 px-6 align-middle text-xs font-semibold text-slate-700 whitespace-nowrap">{exam.room}</td>
                  <td className="py-4 px-6 align-middle">
                    <span className="rounded-full bg-amber-50 text-amber-800 border border-amber-200 px-2.5 py-1 text-[11px] font-bold whitespace-nowrap">
                      {exam.seatNumber}
                    </span>
                  </td>
                </tr>
              ))}
              {filteredExams.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-xs text-slate-400">
                    No {activeTab} examinations scheduled for you this term.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="w-full bg-[#FFFDF8] rounded-2xl border border-[#F5E6CA] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-[#C58B24] shrink-0 mt-0.5" />
          <div>
            <h4 className="text-xs font-bold text-slate-900">Examination Rules & Admit Card Requirement</h4>
            <p className="text-xs text-slate-600 mt-0.5">
              Students must arrive at the examination hall at least 15 minutes prior to start time
              with a printed admit card and student ID.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setShowAdmitCard(true)}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-[#E1CDA8] text-xs font-bold text-slate-800 hover:bg-[#F9EDD6] transition self-start sm:self-auto shrink-0 cursor-pointer"
        >
          <Printer className="w-3.5 h-3.5" />
          <span>View & Print Admit Card</span>
        </button>
      </div>

      {/* Exam detail modal */}
      {selectedExam && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-[2px] z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white rounded-2xl p-6 shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <span className="text-xs font-bold text-[#D5A754] uppercase tracking-wider">
                {selectedExam.code} · {selectedExam.type} Examination
              </span>
              <button type="button" onClick={() => setSelectedExam(null)} aria-label="Close"
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg hover:bg-slate-100 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <h3 className="text-lg font-black text-slate-900 mt-3">{selectedExam.course}</h3>
            <div className="mt-4 space-y-3 text-xs text-slate-600">
              <div className="flex items-center gap-2.5"><Calendar className="w-4 h-4 text-slate-400 shrink-0" /><span className="font-semibold">{selectedExam.date}</span></div>
              <div className="flex items-center gap-2.5"><Clock className="w-4 h-4 text-slate-400 shrink-0" /><span>{selectedExam.time}</span></div>
              <div className="flex items-center gap-2.5"><MapPin className="w-4 h-4 text-slate-400 shrink-0" /><span>{selectedExam.room} · {selectedExam.building}</span></div>
              <div className="flex items-center gap-2.5"><FileText className="w-4 h-4 text-slate-400 shrink-0" /><span>Your seat: <strong className="text-slate-900">{selectedExam.seatNumber}</strong></span></div>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-end gap-2">
              <button type="button" onClick={() => setSelectedExam(null)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-100 transition cursor-pointer">
                Close
              </button>
              <button type="button" onClick={() => { setSelectedExam(null); setShowAdmitCard(true); }}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-[#0B1E36] hover:bg-[#162D4E] text-white transition cursor-pointer">
                View Admit Card
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Admit card modal (printable) */}
      {showAdmitCard && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-start sm:items-center justify-center p-4 overflow-y-auto">
          <style>{`@media print { body * { visibility: hidden; } #admit-card, #admit-card * { visibility: visible; } #admit-card { position: absolute; inset: 0; box-shadow: none; } }`}</style>
          <div className="w-full max-w-2xl my-auto">
            <div id="admit-card" className="bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden">
              <div className="bg-[#0B1E36] text-white p-6 flex items-center justify-between gap-4">
                <div>
                  <p className="text-[10px] font-bold tracking-widest text-[#D5A754] uppercase">Alfa BK University</p>
                  <h3 className="text-xl font-black mt-0.5">Examination Admit Card</h3>
                  <p className="text-xs text-slate-300 mt-0.5">Final Examination · Fall 2026</p>
                </div>
                <div className="w-20 h-24 rounded-xl bg-white/10 border border-white/20 flex flex-col items-center justify-center text-slate-300 shrink-0">
                  <User className="w-8 h-8" />
                  <span className="text-[9px] font-bold mt-1 uppercase tracking-wide">Photo</span>
                </div>
              </div>

              <div className="p-6 space-y-5">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
                  {[
                    ["Student Name", studentProfile.name],
                    ["Student ID", studentProfile.id],
                    ["Department", studentProfile.department],
                    ["Program", studentProfile.program],
                    ["Semester", `${studentProfile.semester} · ${studentProfile.term}`],
                    ["Batch", studentProfile.batch],
                  ].map(([label, value]) => (
                    <div key={label}>
                      <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide">{label}</span>
                      <span className="block font-bold text-slate-900 mt-0.5">{value}</span>
                    </div>
                  ))}
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[560px] text-xs">
                    <thead>
                      <tr className="border-b border-slate-200">
                        {["COURSE", "DATE", "TIME", "ROOM", "SEAT"].map((h) => (
                          <th key={h} className="py-2.5 pr-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {admitExams.map((exam) => (
                        <tr key={exam.id}>
                          <td className="py-2.5 pr-4"><span className="font-bold text-slate-900">{exam.course}</span><span className="block text-slate-400">{exam.code}</span></td>
                          <td className="py-2.5 pr-4 font-semibold text-slate-700 whitespace-nowrap">{exam.date}</td>
                          <td className="py-2.5 pr-4 font-semibold text-slate-700 whitespace-nowrap">{exam.time}</td>
                          <td className="py-2.5 pr-4 font-semibold text-slate-700 whitespace-nowrap">{exam.room}</td>
                          <td className="py-2.5 font-bold text-slate-900 whitespace-nowrap">{exam.seatNumber}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="rounded-2xl bg-[#FFFDF8] border border-[#F5E6CA] p-4 text-xs text-slate-600 space-y-1">
                  <p className="font-bold text-slate-900">Instructions</p>
                  <p>1. Arrive at the examination hall at least 15 minutes before the start time.</p>
                  <p>2. Bring this printed admit card and your student ID card to every examination.</p>
                  <p>3. Mobile phones, smart watches and programmable calculators are not permitted.</p>
                  <p>4. Sit only at your assigned seat number shown above.</p>
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-end gap-3 print:hidden">
              <button type="button" onClick={() => setShowAdmitCard(false)}
                className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-bold cursor-pointer">
                Close
              </button>
              <button type="button" onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C69234] hover:bg-[#B87A1E] text-white text-xs font-bold cursor-pointer">
                <Printer className="w-3.5 h-3.5" /> Print / Save as PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
