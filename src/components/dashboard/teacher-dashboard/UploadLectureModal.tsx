"use client";

import React, { useState } from "react";
import { CheckCircle2, Paperclip, Video, FileText } from "lucide-react";
import { DashboardModal, DashboardButton, DashboardInput } from "@/components/shared";
import {
  LectureLocal,
  PublishState,
  TEACHER_COURSES,
  courseByCode,
  courseLabel,
} from "./teacherData";

interface UploadLectureModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultCourseCode?: string;
  defaultModule?: string;
  /** When set, the modal edits this lecture instead of adding one. */
  initialLecture?: LectureLocal | null;
  onLectureSaved?: (lecture: LectureLocal, moduleTitle: string) => void;
}

const MODULES = [
  "Module 01: Introduction to Relational Databases",
  "Module 02: Advanced SQL & Schema Design",
  "Module 03: Transactions & Concurrency",
];
const selectCls =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-slate-800 font-medium focus:border-[#C69234] focus:ring-1 focus:ring-[#C69234] focus:outline-hidden";
const labelCls = "block text-xs font-bold text-slate-700 mb-1.5";

export default function UploadLectureModal({
  isOpen,
  onClose,
  defaultCourseCode,
  defaultModule = MODULES[0],
  initialLecture,
  onLectureSaved,
}: UploadLectureModalProps) {
  const isEditing = !!initialLecture;
  const [courseCode, setCourseCode] = useState("CSE-305");
  const [module, setModule] = useState(defaultModule);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [contentType, setContentType] = useState<"video" | "pdf" | "slides">("video");
  const [duration, setDuration] = useState("45 mins");
  const [videoUrl, setVideoUrl] = useState("");
  const [fileName, setFileName] = useState("");
  const [status, setStatus] = useState<PublishState>("Published");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  // Re-seed the form whenever the modal is (re)opened for a different record.
  const seedKey = isOpen ? (initialLecture?.id ?? "new") + (defaultCourseCode ?? "") + defaultModule : null;
  const [seededFor, setSeededFor] = useState<string | null>(null);
  if (seedKey !== null && seedKey !== seededFor) {
    setSeededFor(seedKey);
    if (initialLecture) {
      setTitle(initialLecture.title);
      setDescription(initialLecture.description);
      setDuration(initialLecture.duration);
      setVideoUrl(initialLecture.videoUrl ?? "");
      setFileName(initialLecture.fileName ?? "");
      setStatus(initialLecture.status);
      setContentType(
        initialLecture.type.includes("PDF")
          ? "pdf"
          : initialLecture.type.includes("Slides")
            ? "slides"
            : "video"
      );
    } else {
      setCourseCode(defaultCourseCode ?? "CSE-305");
      setModule(defaultModule);
      setTitle("");
      setDescription("");
      setDuration("45 mins");
      setVideoUrl("");
      setFileName("");
      setStatus("Published");
      setContentType("video");
    }
    setSuccess(false);
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const typeLabel =
      contentType === "video" ? "Video + PPT" : contentType === "pdf" ? "PDF Notes" : "Slides Only";
    const saved: LectureLocal = {
      id: initialLecture?.id ?? `lec-${Date.now()}`,
      title: title || "New Lecture Session",
      description: description.trim(),
      duration: duration || "40 mins",
      type: typeLabel,
      status,
      fileName: fileName || undefined,
      videoUrl: contentType === "video" && videoUrl ? videoUrl : undefined,
    };
    setTimeout(() => {
      setSubmitting(false);
      setSuccess(true);
      onLectureSaved?.(saved, module);
      setTimeout(() => {
        setSuccess(false);
        onClose();
      }, 1200);
    }, 500);
  };

  const course = courseByCode(courseCode);

  return (
    <DashboardModal
      isOpen={isOpen}
      onClose={onClose}
      badge="Lecture Curation"
      badgeColor="gold"
      title={isEditing ? "Edit Lecture" : "Add New Lecture"}
      subtitle="Upload recordings, presentation decks, or study material to syllabus modules"
      maxWidth="2xl"
    >
      {success ? (
        <div className="py-12 text-center animate-in zoom-in-95 duration-200">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mb-4 shadow-sm">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <h4 className="text-xl font-bold text-slate-900">
            {isEditing ? "Lecture Updated!" : "Lecture Added!"}
          </h4>
          <p className="mt-1.5 text-xs text-slate-500 max-w-md mx-auto">
            “{title || "New Lecture Session"}” is <strong className="text-slate-700">{status}</strong>{" "}
            in <span className="font-semibold text-slate-700">{module}</span> for{" "}
            {courseLabel(course)} · {course.section}.
            {status === "Draft" && " Students cannot see it until you publish it."}
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>
                Course <span className="text-red-500">*</span>
              </label>
              <select value={courseCode} onChange={(e) => setCourseCode(e.target.value)} className={selectCls}>
                {TEACHER_COURSES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {courseLabel(c)} · {c.section}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelCls}>
                Syllabus Module <span className="text-red-500">*</span>
              </label>
              <select value={module} onChange={(e) => setModule(e.target.value)} className={selectCls}>
                {MODULES.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <DashboardInput
                label={<>Lecture Title <span className="text-red-500">*</span></>}
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Lecture 07: BCNF Decomposition & Minimal Cover"
                labelClassName="text-xs font-bold text-slate-700 mb-1.5 tracking-normal normal-case"
              />
            </div>
            <DashboardInput
              label="Estimated Duration"
              type="text"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              placeholder="e.g. 45 mins"
              labelClassName="text-xs font-bold text-slate-700 mb-1.5 tracking-normal normal-case"
            />
          </div>

          <div>
            <label className={labelCls}>Description / Topic Notes</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Outline key concepts, required readings, and discussion topics — shown under the lecture title in the course list..."
              className="w-full rounded-xl border border-slate-200 bg-white p-3 text-xs text-slate-800 focus:border-[#C69234] focus:ring-1 focus:ring-[#C69234] focus:outline-hidden resize-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-2">Delivery Format</label>
            <div className="grid grid-cols-3 gap-3">
              {(
                [
                  { id: "video", label: "Video Recording", icon: Video },
                  { id: "pdf", label: "Lecture Notes (PDF)", icon: FileText },
                  { id: "slides", label: "Slide Deck (PPT)", icon: FileText },
                ] as const
              ).map((item) => {
                const Icon = item.icon;
                const isSelected = contentType === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setContentType(item.id)}
                    className={`flex flex-col items-center gap-2 p-3 rounded-2xl border text-center transition cursor-pointer ${
                      isSelected
                        ? "border-[#C69234] bg-[#FFF8ED] text-[#C69234] font-bold shadow-2xs"
                        : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50 font-medium"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-[11px]">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {contentType === "video" && (
            <div>
              <label className={labelCls}>Stream Video Link (YouTube, Vimeo, or S3 CDN)</label>
              <input
                type="url"
                value={videoUrl}
                onChange={(e) => setVideoUrl(e.target.value)}
                placeholder="https://streams.alfa.edu/courses/cse305/lec07.mp4"
                className={selectCls}
              />
            </div>
          )}

          <div>
            <label className={labelCls}>Upload Slide Deck / Attachment</label>
            <label className="flex items-center gap-3 border-2 border-dashed border-slate-200 hover:border-[#C69234] rounded-2xl px-4 py-3.5 cursor-pointer bg-slate-50/60 transition">
              <Paperclip className="w-5 h-5 text-slate-400 shrink-0" />
              <span className="text-xs text-slate-600 font-medium break-all">
                {fileName || "Choose a file (MP4, PDF, PPTX, ZIP up to 500MB) — its name is shown in the lecture list"}
              </span>
              <input
                type="file"
                className="hidden"
                onChange={(e) => setFileName(e.target.files?.[0]?.name ?? "")}
              />
            </label>
          </div>

          <div>
            <label className={labelCls}>Publish State</label>
            <div className="flex items-center gap-3">
              {(["Published", "Draft"] as PublishState[]).map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setStatus(v)}
                  className={`rounded-xl px-5 py-2.5 text-xs font-bold border transition cursor-pointer ${
                    status === v
                      ? "border-[#C69234] bg-[#FFF8ED] text-[#C69234]"
                      : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {v}
                  {v === "Draft" ? " (hidden from students)" : " (visible to students)"}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
            <DashboardButton type="button" variant="secondary" size="sm" onClick={onClose}>
              Cancel
            </DashboardButton>
            <DashboardButton type="submit" variant="gold" size="sm" loading={submitting}>
              {isEditing ? "Save Changes" : status === "Draft" ? "Save as Draft" : "Publish Lecture"}
            </DashboardButton>
          </div>
        </form>
      )}
    </DashboardModal>
  );
}
