"use client";

import React, { useState } from "react";
import { CheckCircle2, Paperclip } from "lucide-react";
import {
  PublishState,
  TEACHER_COURSES,
  courseByCode,
  courseLabel,
} from "./teacherData";

interface UploadLectureFormProps {
  onSuccess?: () => void;
  onCancel?: () => void;
}

const MODULES = [
  "Module 01: Introduction to Relational Databases",
  "Module 02: Advanced SQL & Schema Design",
  "Module 03: Transactions & Concurrency",
];
const inputCls =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-slate-800 focus:border-[#0B1E36] focus:outline-hidden";
const labelCls = "block text-xs font-semibold text-slate-700 mb-1.5";
const CONTENT_LABEL: Record<string, string> = {
  video: "Video Recording",
  pdf: "PDF Document",
  pptx: "PowerPoint Slides",
};

export default function UploadLectureForm({ onSuccess, onCancel }: UploadLectureFormProps) {
  const [courseCode, setCourseCode] = useState("CSE-305");
  const [module, setModule] = useState(MODULES[0]);
  const [title, setTitle] = useState("Lecture 1.4: Schema Refinement and Normal Forms");
  const [description, setDescription] = useState(
    "In this session, we cover functional dependencies, 1NF, 2NF, 3NF, and BCNF with hands-on decomposition examples."
  );
  const [contentType, setContentType] = useState("video");
  const [duration, setDuration] = useState("45 mins");
  const [fileName, setFileName] = useState("");
  const [status, setStatus] = useState<PublishState>("Published");
  const [published, setPublished] = useState(false);

  const course = courseByCode(courseCode);

  const save = (nextStatus: PublishState) => {
    setStatus(nextStatus);
    setPublished(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    save(status);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Upload New Lecture
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-slate-500">
          Publish slides, reference files or class recordings
        </p>
      </div>

      <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-xs">
        {published ? (
          <div className="py-8">
            <div className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mb-4">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                Lecture {status === "Draft" ? "Saved as Draft" : "Published Successfully"}!
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                {status === "Published"
                  ? `Students of ${courseLabel(course)} · ${course.section} can now stream and download it from ${module}.`
                  : "Students cannot see it until you publish it from the course Lectures tab."}
              </p>
            </div>
            {/* Receiving surface: every form field, as saved */}
            <dl className="mx-auto mt-6 max-w-lg space-y-2 rounded-2xl bg-slate-50 border border-slate-100 p-5 text-xs">
              {[
                ["Course", `${courseLabel(course)} · ${course.section}`],
                ["Module", module],
                ["Lecture title", title],
                ["Description", description],
                ["Content type", CONTENT_LABEL[contentType]],
                ["Duration", duration],
                ["File", fileName || "None"],
                ["Publish state", status],
              ].map(([k, v]) => (
                <div key={k} className="flex items-start justify-between gap-4">
                  <dt className="font-semibold text-slate-500 shrink-0">{k}</dt>
                  <dd className="font-medium text-slate-800 text-right">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 flex justify-center gap-3">
              <button
                type="button"
                onClick={() => setPublished(false)}
                className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition cursor-pointer"
              >
                Edit Again
              </button>
              <button
                type="button"
                onClick={onSuccess}
                className="rounded-xl bg-[#C69234] hover:bg-[#B87A1E] px-6 py-2.5 text-xs font-bold text-white shadow-sm transition active:scale-95 cursor-pointer"
              >
                Go to Course Lectures
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Course</label>
                <select value={courseCode} onChange={(e) => setCourseCode(e.target.value)} className={inputCls}>
                  {TEACHER_COURSES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {courseLabel(c)} · {c.section}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelCls}>Module</label>
                <select value={module} onChange={(e) => setModule(e.target.value)} className={inputCls}>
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
                <label className={labelCls}>Lecture Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter lecture title..."
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Estimated Duration</label>
                <input
                  type="text"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  placeholder="e.g. 45 mins"
                  className={inputCls}
                />
              </div>
            </div>

            <div>
              <label className={labelCls}>Description / Topic Notes</label>
              <textarea
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Provide overview of lecture content — shown under the title in the course lecture list..."
                className={inputCls}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-2">
                Content Type
              </label>
              <div className="flex flex-wrap items-center gap-6 text-xs text-slate-700">
                {Object.entries(CONTENT_LABEL).map(([value, label]) => (
                  <label key={value} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="contentType"
                      value={value}
                      checked={contentType === value}
                      onChange={() => setContentType(value)}
                      className="accent-[#C69234]"
                    />
                    <span>{label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className={labelCls}>Lecture File</label>
              <label className="flex items-center gap-3 border-2 border-dashed border-slate-200 hover:border-[#C69234] rounded-2xl px-4 py-4 cursor-pointer bg-slate-50/60 transition">
                <Paperclip className="w-5 h-5 text-slate-400 shrink-0" />
                <span className="text-xs text-slate-600 font-medium break-all">
                  {fileName ||
                    "Choose the video/file (MP4, PDF, PPTX up to 500MB) — its name is shown in the lecture list"}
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

            <div className="flex items-center justify-end gap-3 pt-3">
              <button
                type="button"
                onClick={onCancel}
                className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => save("Draft")}
                className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition cursor-pointer"
              >
                Save as Draft
              </button>
              <button
                type="submit"
                className="rounded-xl bg-[#C69234] hover:bg-[#B87A1E] px-6 py-2.5 text-xs font-bold text-white shadow-sm transition active:scale-95 cursor-pointer"
              >
                {status === "Draft" ? "Save Draft" : "Publish Lecture"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
