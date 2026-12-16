"use client";

import React, { useState } from "react";
import { Bell, CheckCircle2, ChevronDown, Paperclip, Trash2 } from "lucide-react";
import {
  AUDIENCES,
  CANONICAL_COURSES,
  DEPARTMENTS,
  NOTICE_CATEGORIES,
} from "./canonical";

export interface AnnouncementItem {
  id: string;
  title: string;
  message: string;
  category: string;
  audience: string;
  audienceTarget?: string;
  attachment?: string;
  date: string;
  status: "Published" | "Draft";
}

const initialAnnouncements: AnnouncementItem[] = [
  {
    id: "ann-1",
    title: "Final Exam Routine Published — Fall 2026",
    message:
      "The final exam routine for Fall 2026 is published. Check your course-wise date, time and venue in the Exams section and collect your admit card from the department office.",
    category: "Exam",
    audience: "All Students",
    attachment: "Final-Exam-Routine-Fall-2026.pdf",
    date: "Dec 10, 2026",
    status: "Published",
  },
  {
    id: "ann-2",
    title: "Course Registration Opens for Spring 2027",
    message:
      "Course registration for Spring 2027 opens on Jan 10, 2027 and closes on Jan 25, 2027. Complete registration before the deadline to avoid a late fee.",
    category: "Academic",
    audience: "All Users",
    date: "Dec 08, 2026",
    status: "Published",
  },
  {
    id: "ann-3",
    title: "CSE-305 Mid-semester Marks Published",
    message:
      "Assignment, quiz and midterm marks for CSE-305 Database Management Systems are now available in the student portal.",
    category: "Academic",
    audience: "Specific Course",
    audienceTarget: "CSE-305 Database Management Systems",
    date: "Dec 05, 2026",
    status: "Published",
  },
  {
    id: "ann-4",
    title: "University Closed for Winter Break",
    message:
      "All academic and administrative offices will remain closed during the winter break. Classes resume as per the academic calendar.",
    category: "Administrative",
    audience: "All Users",
    date: "Dec 20, 2026",
    status: "Draft",
  },
  {
    id: "ann-5",
    title: "Annual Science & Innovation Fair 2026",
    message:
      "Students are invited to register project teams for the Annual Science & Innovation Fair 2026 through the Events page.",
    category: "Event",
    audience: "All Students",
    attachment: "Science-Fair-Guidelines.pdf",
    date: "Nov 28, 2026",
    status: "Published",
  },
];

const inputClass =
  "w-full px-4 py-3 rounded-xl border border-slate-200 text-xs sm:text-sm font-medium text-slate-800 placeholder-slate-400 focus:outline-hidden focus:border-[#C69234] shadow-2xs transition";
const labelClass =
  "block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2";

export default function AdminAnnouncementsView() {
  const [announcements, setAnnouncements] =
    useState<AnnouncementItem[]>(initialAnnouncements);
  const [category, setCategory] = useState<string>("Exam");
  const [audience, setAudience] = useState<string>("All Students");
  const [audienceTarget, setAudienceTarget] = useState<string>(
    "CSE-305 Database Management Systems"
  );
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [attachment, setAttachment] = useState("");
  const [status, setStatus] = useState<"Published" | "Draft">("Published");
  const [notification, setNotification] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3500);
  };

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !message.trim()) {
      alert("Please fill in both announcement title and message body.");
      return;
    }
    const item: AnnouncementItem = {
      id: `ann-${Date.now()}`,
      title: title.trim(),
      message: message.trim(),
      category,
      audience,
      audienceTarget:
        audience === "Specific Course" || audience === "Specific Department"
          ? audienceTarget
          : undefined,
      attachment: attachment.trim() || undefined,
      date: "Today",
      status,
    };
    setAnnouncements([item, ...announcements]);
    setTitle("");
    setMessage("");
    setAttachment("");
    showToast(
      status === "Published"
        ? `Announcement "${item.title}" published to ${audience}!`
        : `Announcement "${item.title}" saved as draft.`
    );
  };

  const handleDelete = (id: string, itemTitle: string) => {
    setAnnouncements(announcements.filter((a) => a.id !== id));
    showToast(`"${itemTitle}" removed.`);
  };

  return (
    <div className="space-y-6">
      {notification && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 bg-[#0B1E36] text-white text-xs font-semibold rounded-xl shadow-lg border border-[#C69234]/30 animate-in fade-in slide-in-from-bottom-2">
          <CheckCircle2 className="w-4 h-4 text-[#C69234]" />
          <span>{notification}</span>
        </div>
      )}

      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1E36] tracking-tight">
          Announcements
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 font-normal mt-1">
          Publish notices to students, teachers, a specific course, or a department
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
        <div className="lg:col-span-2 rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-7 shadow-2xs space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#0B1E36] tracking-tight">
              Publish New Announcement
            </h2>
            <Bell className="w-5 h-5 text-slate-400 stroke-[1.8]" />
          </div>

          <form onSubmit={handlePublish} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={labelClass}>Category</label>
                <div className="relative">
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className={`${inputClass} appearance-none pr-10 cursor-pointer`}
                  >
                    {NOTICE_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>
              <div>
                <label className={labelClass}>Status</label>
                <div className="relative">
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as "Published" | "Draft")}
                    className={`${inputClass} appearance-none pr-10 cursor-pointer`}
                  >
                    <option value="Published">Published</option>
                    <option value="Draft">Draft</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>
            </div>

            <div>
              <label className={labelClass}>Audience</label>
              <div className="relative">
                <select
                  value={audience}
                  onChange={(e) => {
                    setAudience(e.target.value);
                    if (e.target.value === "Specific Department")
                      setAudienceTarget("CSE");
                    if (e.target.value === "Specific Course")
                      setAudienceTarget("CSE-305 Database Management Systems");
                  }}
                  className={`${inputClass} appearance-none pr-10 cursor-pointer`}
                >
                  {AUDIENCES.map((a) => (
                    <option key={a} value={a}>
                      {a}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {audience === "Specific Course" && (
              <div>
                <label className={labelClass}>Course</label>
                <select
                  value={audienceTarget}
                  onChange={(e) => setAudienceTarget(e.target.value)}
                  className={`${inputClass} cursor-pointer`}
                >
                  {CANONICAL_COURSES.map((c) => (
                    <option key={c.code} value={`${c.code} ${c.title}`}>
                      {c.code} {c.title}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {audience === "Specific Department" && (
              <div>
                <label className={labelClass}>Department</label>
                <select
                  value={audienceTarget}
                  onChange={(e) => setAudienceTarget(e.target.value)}
                  className={`${inputClass} cursor-pointer`}
                >
                  {DEPARTMENTS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <label className={labelClass}>Announcement Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter notice headline..."
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Message Body</label>
              <textarea
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Compose announcement text..."
                className={`${inputClass} leading-relaxed resize-none`}
              />
            </div>

            <div>
              <label className={labelClass}>Attachment (file name)</label>
              <div className="relative">
                <Paperclip className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={attachment}
                  onChange={(e) => setAttachment(e.target.value)}
                  placeholder="e.g. Final-Exam-Routine.pdf (optional)"
                  className={`${inputClass} pl-10`}
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 px-4 rounded-xl bg-[#0B1E36] hover:bg-[#122844] text-white text-xs sm:text-sm font-bold tracking-wide shadow-xs hover:shadow-md transition cursor-pointer"
            >
              {status === "Published" ? "Publish Broadcast" : "Save Draft"}
            </button>
          </form>
        </div>

        <div className="lg:col-span-3 rounded-2xl border border-slate-200/80 bg-white shadow-2xs overflow-hidden">
          <div className="p-5 sm:p-6 pb-3">
            <h2 className="text-lg font-bold text-[#0B1E36] tracking-tight">
              Published Announcements
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-100 text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                  <th className="py-3 px-4">Title</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Audience</th>
                  <th className="py-3 px-4">Attachment</th>
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs font-medium text-slate-700">
                {announcements.map((a) => (
                  <tr key={a.id} className="hover:bg-slate-50/60 transition align-top">
                    <td className="py-3.5 px-4 min-w-[200px]">
                      <span className="block font-bold text-slate-900">{a.title}</span>
                      <span className="block text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                        {a.message}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span className="px-2 py-0.5 rounded-lg bg-amber-50 text-[#9E7321] font-bold text-[11px] border border-amber-200/60">
                        {a.category}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      {a.audience}
                      {a.audienceTarget && (
                        <span className="block text-[11px] text-slate-400">
                          {a.audienceTarget}
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap text-slate-500">
                      {a.attachment || "—"}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">{a.date}</td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                          a.status === "Published"
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200/60"
                            : "bg-slate-100 text-slate-600 border-slate-200"
                        }`}
                      >
                        {a.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => handleDelete(a.id, a.title)}
                        title="Remove announcement"
                        className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
