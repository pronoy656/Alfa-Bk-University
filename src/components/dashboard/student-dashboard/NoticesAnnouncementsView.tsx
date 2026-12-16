"use client";

import React, { useState } from "react";
import { X, FileText, Download, Users } from "lucide-react";
import {
  studentNotices,
  NOTICE_CATEGORIES,
  type StudentNotice,
} from "./studentMockData";

export default function NoticesAnnouncementsView() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeNotice, setActiveNotice] = useState<StudentNotice | null>(null);

  const filteredNotices = studentNotices.filter(
    (n) => selectedCategory === "All" || n.category === selectedCategory
  );

  return (
    <div className="w-full space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1E36] tracking-tight">
          Notices & Announcements
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-slate-500 font-medium">
          Stay updated with the latest university events, holiday declarations, and schedules.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2 pt-1">
        {NOTICE_CATEGORIES.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                isActive
                  ? "bg-[#C69234] text-white shadow-2xs"
                  : "bg-white text-slate-700 border border-slate-200/80 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-1">
        {filteredNotices.map((notice) => (
          <div
            key={notice.id}
            className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs hover:border-slate-300 transition duration-200 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-md bg-amber-50 text-amber-800 border border-amber-200/60 px-2.5 py-1 text-[11px] font-bold">
                  {notice.category}
                </span>
                <span className="text-[11px] font-medium text-slate-400">{notice.date}</span>
              </div>
              <h2 className="mt-3.5 text-base sm:text-lg font-bold text-slate-900 leading-snug">
                {notice.title}
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-slate-500 leading-relaxed line-clamp-2">
                {notice.description}
              </p>
              <p className="mt-2 text-[11px] font-semibold text-slate-400 flex items-center gap-1">
                <Users className="w-3 h-3" /> Audience: {notice.audience}
                {notice.attachment && <span>· Attachment included</span>}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3 text-xs">
              <span className="font-medium text-slate-500 truncate">{notice.publisher}</span>
              <button
                type="button"
                onClick={() => setActiveNotice(notice)}
                className="text-[#C69234] hover:text-[#B87A1E] font-bold inline-flex items-center gap-1 transition cursor-pointer shrink-0"
              >
                <span>Read More</span>
                <span>→</span>
              </button>
            </div>
          </div>
        ))}
        {filteredNotices.length === 0 && (
          <div className="md:col-span-2 rounded-2xl border border-slate-200/80 bg-white p-10 text-center text-xs text-slate-400">
            No notices in this category.
          </div>
        )}
      </div>

      {activeNotice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white shadow-2xl border border-slate-100 flex flex-col">
            <div className="bg-[#0B1E36] p-6 text-white relative">
              <button
                type="button"
                onClick={() => setActiveNotice(null)}
                aria-label="Close"
                className="absolute top-5 right-5 flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-slate-300 hover:bg-white/20 hover:text-white transition cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
              <span className="text-[10px] font-bold tracking-widest text-[#D5A754] uppercase">
                {activeNotice.category} NOTICE · {activeNotice.date}
              </span>
              <h3 className="mt-1 text-lg sm:text-xl font-bold leading-snug text-white pr-6">
                {activeNotice.title}
              </h3>
              <p className="mt-1 text-xs text-slate-300">
                Issued by {activeNotice.publisher} · Audience: {activeNotice.audience}
              </p>
            </div>

            <div className="p-6 sm:p-8 space-y-4">
              <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
                {activeNotice.fullBody}
              </p>

              {activeNotice.attachment && (
                <div className="flex items-center justify-between gap-3 p-4 rounded-2xl border border-slate-100 bg-slate-50/60">
                  <div className="flex items-center gap-3 min-w-0">
                    <FileText className="w-5 h-5 text-[#C69234] shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-900 truncate">{activeNotice.attachment.name}</p>
                      <p className="text-[11px] text-slate-400">Attachment · {activeNotice.attachment.size}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => alert(`Downloading: ${activeNotice.attachment!.name}`)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 cursor-pointer shrink-0"
                  >
                    <Download className="w-3.5 h-3.5" /> Download
                  </button>
                </div>
              )}

              <div className="pt-4 border-t border-slate-100 flex items-center justify-end">
                <button
                  type="button"
                  onClick={() => setActiveNotice(null)}
                  className="rounded-xl bg-[#0B1E36] hover:bg-[#162D4E] text-white px-5 py-2.5 text-xs font-bold transition cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
