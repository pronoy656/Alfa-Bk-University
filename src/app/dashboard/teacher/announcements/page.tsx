"use client";

import React, { useState } from "react";
import { Paperclip, Plus, Send, CheckCircle2, Trash2 } from "lucide-react";
import {
  AUDIENCES,
  DEPARTMENTS,
  NOTICE_CATEGORIES,
  TEACHER_COURSES,
  courseByCode,
  courseLabel,
} from "@/components/dashboard/teacher-dashboard/teacherData";

interface Announcement {
  id: string;
  category: string;
  audience: string;
  /** e.g. "CSE-305 · Database Management Systems · Section A" or "CSE Department" */
  audienceDetail?: string;
  title: string;
  body: string;
  date: string;
  attachmentName?: string;
}

const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  {
    id: "a-1",
    category: "Academic",
    audience: "Specific Course",
    audienceDetail: "CSE-305 · Database Management Systems · Section A",
    title: "Lab 02 Assignment Deadline Extended to Sunday",
    body: "Due to mid-semester review workshops, the submission portal for Normalization practice will remain open until Sunday, Oct 18, 11:59 PM.",
    date: "Oct 7, 2026",
    attachmentName: "lab02-revised-schedule.pdf",
  },
  {
    id: "a-2",
    category: "Event",
    audience: "Specific Course",
    audienceDetail: "CSE-311 · Software Engineering · Section B",
    title: "Guest Lecture: Microservices in Production by Tech Lead",
    body: "Next Wednesday we will host an industry speaker from Belgrade Tech Hub. Attendance is mandatory for group project members.",
    date: "Oct 4, 2026",
  },
  {
    id: "a-3",
    category: "Exam",
    audience: "All Students",
    title: "Midterm Exam Routine Published (Fall 2026)",
    body: "The midterm routine for all CSE courses is now available. CSE-305 midterm is on Sunday, Nov 01, 09:00 AM in Room 302. Bring your student ID card.",
    date: "Oct 2, 2026",
    attachmentName: "midterm-routine-fall2026.pdf",
  },
];

const CATEGORY_BADGE: Record<string, string> = {
  Exam: "bg-red-50 text-red-700 border border-red-200",
  Academic: "bg-blue-50 text-blue-700 border border-blue-200",
  Administrative: "bg-slate-100 text-slate-700 border border-slate-200",
  Event: "bg-emerald-50 text-emerald-700 border border-emerald-200",
};

const inputCls =
  "w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs text-slate-800 focus:border-[#C69234] focus:outline-hidden";
const labelCls = "block text-xs font-semibold text-slate-700 mb-1";

export default function TeacherAnnouncementsPage() {
  const [showCompose, setShowCompose] = useState(false);
  const [category, setCategory] = useState<string>("Academic");
  const [audience, setAudience] = useState<string>("Specific Course");
  const [courseCode, setCourseCode] = useState("CSE-305");
  const [department, setDepartment] = useState<string>("CSE");
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [attachmentName, setAttachmentName] = useState("");
  const [sent, setSent] = useState(false);
  const [announcements, setAnnouncements] = useState<Announcement[]>(INITIAL_ANNOUNCEMENTS);
  const [notice, setNotice] = useState("");

  const audienceDetail =
    audience === "Specific Course"
      ? `${courseCode} · ${courseByCode(courseCode).title} · ${courseByCode(courseCode).section}`
      : audience === "Specific Department"
        ? `${department} Department`
        : undefined;

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const announcement: Announcement = {
      id: `a-${Date.now()}`,
      category,
      audience,
      audienceDetail,
      title: title.trim(),
      body: message.trim(),
      date: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      attachmentName: attachmentName || undefined,
    };
    setAnnouncements((prev) => [announcement, ...prev]);
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setShowCompose(false);
      setTitle("");
      setMessage("");
      setAttachmentName("");
      setNotice(
        `Announcement published: ${announcement.category} · ${announcement.audience}${
          announcement.audienceDetail ? ` (${announcement.audienceDetail})` : ""
        }${announcement.attachmentName ? ` · attachment ${announcement.attachmentName}` : ""}.`
      );
    }, 1200);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Class Announcements
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-500">
            Broadcast notices, room changes, and reminders to enrolled students
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowCompose(!showCompose)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#C69234] hover:bg-[#B87A1E] px-4 py-2.5 text-xs font-bold text-white shadow-2xs transition cursor-pointer self-start sm:self-auto"
        >
          <Plus className="h-3.5 w-3.5" />
          {showCompose ? "Cancel" : "New Announcement"}
        </button>
      </div>

      {notice && (
        <div className="flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-800">
          <CheckCircle2 className="h-4 w-4 shrink-0" /> {notice}
        </div>
      )}

      {showCompose && (
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs animate-in fade-in duration-200">
          <h3 className="text-sm font-bold text-slate-900 mb-3">Compose Announcement</h3>
          {sent ? (
            <div className="py-6 text-center text-emerald-600 font-bold text-sm flex items-center justify-center gap-2">
              <CheckCircle2 className="h-5 w-5" />
              Announcement broadcast successfully!
            </div>
          ) : (
            <form onSubmit={handleSend} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className={inputCls}
                  >
                    {NOTICE_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Audience</label>
                  <select
                    value={audience}
                    onChange={(e) => setAudience(e.target.value)}
                    className={inputCls}
                  >
                    {AUDIENCES.map((a) => (
                      <option key={a} value={a}>
                        {a}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {audience === "Specific Course" && (
                <div>
                  <label className={labelCls}>Recipient Course</label>
                  <select
                    value={courseCode}
                    onChange={(e) => setCourseCode(e.target.value)}
                    className={inputCls}
                  >
                    {TEACHER_COURSES.map((c) => (
                      <option key={c.code} value={c.code}>
                        {courseLabel(c)} · {c.section} ({c.enrolled} students)
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {audience === "Specific Department" && (
                <div>
                  <label className={labelCls}>Recipient Department</label>
                  <select
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className={inputCls}
                  >
                    {DEPARTMENTS.map((d) => (
                      <option key={d} value={d}>
                        {d} Department
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label className={labelCls}>Subject Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Schedule Update for Next Week"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className={inputCls}
                />
              </div>

              <div>
                <label className={labelCls}>Message Content</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Write message..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className={inputCls}
                />
              </div>

              <div>
                <label className={labelCls}>Attachment (optional)</label>
                <label className="flex items-center gap-3 border-2 border-dashed border-slate-200 hover:border-[#C69234] rounded-2xl px-4 py-3 cursor-pointer bg-slate-50/60 transition">
                  <Paperclip className="w-4 h-4 text-slate-400 shrink-0" />
                  <span className="text-xs text-slate-600 font-medium break-all">
                    {attachmentName ||
                      "Attach a notice PDF/image — its name is shown on the announcement"}
                  </span>
                  <input
                    type="file"
                    className="hidden"
                    onChange={(e) => setAttachmentName(e.target.files?.[0]?.name ?? "")}
                  />
                </label>
                {attachmentName && (
                  <button
                    type="button"
                    onClick={() => setAttachmentName("")}
                    className="mt-1.5 text-[11px] font-semibold text-red-500 hover:underline cursor-pointer"
                  >
                    Remove attachment
                  </button>
                )}
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B1E36] hover:bg-[#152D4D] px-5 py-2 text-xs font-bold text-white transition cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" />
                  Broadcast Notice
                </button>
              </div>
            </form>
          )}
        </div>
      )}

      <div className="space-y-4">
        {announcements.map((a) => (
          <div
            key={a.id}
            className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs space-y-2"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${CATEGORY_BADGE[a.category] ?? CATEGORY_BADGE.Academic}`}
              >
                {a.category}
              </span>
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                {a.audience}
                {a.audienceDetail ? ` · ${a.audienceDetail}` : ""}
              </span>
              <span className="ml-auto flex items-center gap-3">
                <span className="text-[11px] text-slate-400">{a.date}</span>
                <button
                  type="button"
                  title="Delete announcement"
                  onClick={() => {
                    setAnnouncements((prev) => prev.filter((item) => item.id !== a.id));
                    setNotice(`Announcement “${a.title}” deleted.`);
                  }}
                  className="p-1.5 rounded-lg border border-slate-200 text-red-500 hover:bg-red-50 transition cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </span>
            </div>
            <h3 className="text-sm font-bold text-slate-900">{a.title}</h3>
            <p className="text-xs text-slate-600 leading-relaxed">{a.body}</p>
            {a.attachmentName && (
              <p className="inline-flex items-center gap-1.5 rounded-xl bg-slate-50 border border-slate-100 px-3 py-1.5 text-[11px] font-semibold text-slate-600">
                <Paperclip className="h-3.5 w-3.5 text-[#C69234]" />
                {a.attachmentName}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
