"use client";

import React, { useState } from "react";
import {
  Plus,
  Folder,
  Download,
  Trash2,
  CheckCircle2,
  Upload,
} from "lucide-react";
import { DashboardModal, DashboardButton } from "@/components/shared";
import {
  AUDIENCES,
  CANONICAL_COURSES,
  DEPARTMENTS,
  DOCUMENT_CATEGORIES,
} from "./canonical";

export interface DocumentItem {
  id: string;
  title: string;
  category: string;
  audience: string;
  audienceTarget?: string;
  fileName: string;
  size: string;
  uploadedDate: string;
  fileType: "pdf" | "docx";
}

const initialDocuments: DocumentItem[] = [
  {
    id: "doc-1",
    title: "Academic Calendar 2026-27",
    category: "Academic Calendar",
    audience: "All Users",
    fileName: "Academic Calendar 2026-27.pdf",
    size: "2.4 MB",
    uploadedDate: "Aug 15, 2026",
    fileType: "pdf",
  },
  {
    id: "doc-2",
    title: "Final Exam Routine — Fall 2026",
    category: "Exam",
    audience: "All Students",
    fileName: "Final-Exam-Routine-Fall-2026.pdf",
    size: "860 KB",
    uploadedDate: "Dec 10, 2026",
    fileType: "pdf",
  },
  {
    id: "doc-3",
    title: "Course Drop & Add Form",
    category: "Forms",
    audience: "All Students",
    fileName: "Course Drop & Add Form.docx",
    size: "450 KB",
    uploadedDate: "Sep 02, 2026",
    fileType: "docx",
  },
  {
    id: "doc-4",
    title: "Grading Scale & Policies",
    category: "Policies",
    audience: "All Users",
    fileName: "Grading Scale & Policies.pdf",
    size: "1.2 MB",
    uploadedDate: "Sep 20, 2026",
    fileType: "pdf",
  },
  {
    id: "doc-5",
    title: "CSE-305 Course Notice — Lab Schedule",
    category: "Notices",
    audience: "Specific Course",
    audienceTarget: "CSE-305 Database Management Systems",
    fileName: "CSE-305-Lab-Schedule-Notice.pdf",
    size: "320 KB",
    uploadedDate: "Nov 18, 2026",
    fileType: "pdf",
  },
];

const fieldClass =
  "w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-hidden focus:border-[#C69234]";
const labelClass = "block text-xs font-bold text-slate-700 mb-1.5";

export default function AdminDocumentsView() {
  const [documents, setDocuments] = useState<DocumentItem[]>(initialDocuments);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState<string>("Policies");
  const [newAudience, setNewAudience] = useState<string>("All Users");
  const [newTarget, setNewTarget] = useState<string>(
    "CSE-305 Database Management Systems"
  );
  const [newFileName, setNewFileName] = useState("");
  const [notification, setNotification] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3500);
  };

  const handleSaveUpload = () => {
    if (!newTitle.trim()) {
      alert("Please enter a document title.");
      return;
    }
    const fileName =
      newFileName.trim() ||
      (newTitle.endsWith(".pdf") || newTitle.endsWith(".docx")
        ? newTitle.trim()
        : `${newTitle.trim()}.pdf`);
    const doc: DocumentItem = {
      id: `doc-${Date.now()}`,
      title: newTitle.trim(),
      category: newCategory,
      audience: newAudience,
      audienceTarget:
        newAudience === "Specific Course" || newAudience === "Specific Department"
          ? newTarget
          : undefined,
      fileName,
      size: "1.5 MB",
      uploadedDate: "Today",
      fileType: fileName.endsWith(".docx") ? "docx" : "pdf",
    };
    setDocuments([doc, ...documents]);
    setIsUploadModalOpen(false);
    setNewTitle("");
    setNewFileName("");
    showToast(`Document "${doc.title}" uploaded to repository!`);
  };

  const handleDelete = (id: string, title: string) => {
    setDocuments(documents.filter((d) => d.id !== id));
    showToast(`"${title}" removed from repository.`);
  };

  return (
    <div className="space-y-6">
      {notification && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 bg-[#0B1E36] text-white text-xs font-semibold rounded-xl shadow-lg border border-[#C69234]/30 animate-in fade-in slide-in-from-bottom-2">
          <CheckCircle2 className="w-4 h-4 text-[#C69234]" />
          <span>{notification}</span>
        </div>
      )}

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1E36] tracking-tight">
            Documents
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 font-normal mt-1">
            Manage the global student-teacher document repository
          </p>
        </div>
        <button
          type="button"
          onClick={() => setIsUploadModalOpen(true)}
          className="self-start md:self-auto inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#C69234] hover:bg-[#b58328] text-white text-xs font-bold shadow-xs transition cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
          <span>Upload New</span>
        </button>
      </div>

      <div className="rounded-2xl border border-slate-200/80 bg-white shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-100 text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                <th className="py-3.5 px-4 sm:px-6">Title</th>
                <th className="py-3.5 px-4 sm:px-6">Category</th>
                <th className="py-3.5 px-4 sm:px-6">Audience</th>
                <th className="py-3.5 px-4 sm:px-6">File</th>
                <th className="py-3.5 px-4 sm:px-6">Size</th>
                <th className="py-3.5 px-4 sm:px-6">Uploaded</th>
                <th className="py-3.5 px-4 sm:px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs font-medium text-slate-700">
              {documents.map((doc) => (
                <tr key={doc.id} className="hover:bg-slate-50/60 transition">
                  <td className="py-4 px-4 sm:px-6 whitespace-nowrap">
                    <span className="flex items-center gap-3">
                      <span className="w-9 h-9 rounded-lg bg-amber-50/80 border border-amber-200/50 flex items-center justify-center shrink-0">
                        <Folder className="w-4 h-4 text-[#C69234] fill-[#C69234]/15" />
                      </span>
                      <span className="font-bold text-slate-800">{doc.title}</span>
                    </span>
                  </td>
                  <td className="py-4 px-4 sm:px-6 whitespace-nowrap">
                    <span className="px-2 py-0.5 rounded-lg bg-amber-50 text-[#9E7321] font-bold text-[11px] border border-amber-200/60">
                      {doc.category}
                    </span>
                  </td>
                  <td className="py-4 px-4 sm:px-6 whitespace-nowrap">
                    {doc.audience}
                    {doc.audienceTarget && (
                      <span className="block text-[11px] text-slate-400">
                        {doc.audienceTarget}
                      </span>
                    )}
                  </td>
                  <td className="py-4 px-4 sm:px-6 whitespace-nowrap text-slate-500">
                    {doc.fileName}
                  </td>
                  <td className="py-4 px-4 sm:px-6 whitespace-nowrap">{doc.size}</td>
                  <td className="py-4 px-4 sm:px-6 whitespace-nowrap">{doc.uploadedDate}</td>
                  <td className="py-4 px-4 sm:px-6 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => showToast(`Downloading "${doc.fileName}"...`)}
                        title="Download document"
                        className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition cursor-pointer"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(doc.id, doc.title)}
                        title="Remove document"
                        className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {documents.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400 text-xs">
                    No documents in the repository yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <DashboardModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        title="Upload Document to Library"
        subtitle="Make calendars, exam files, forms, policies, and notices available to the campus community"
        maxWidth="max-w-md"
      >
        <div className="space-y-4">
          <div>
            <label className={labelClass}>Document Title *</label>
            <input
              type="text"
              placeholder="e.g. Examination Guidelines 2026"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className={fieldClass}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>Category</label>
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                className={fieldClass}
              >
                {DOCUMENT_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass}>Audience</label>
              <select
                value={newAudience}
                onChange={(e) => {
                  setNewAudience(e.target.value);
                  if (e.target.value === "Specific Department") setNewTarget("CSE");
                  if (e.target.value === "Specific Course")
                    setNewTarget("CSE-305 Database Management Systems");
                }}
                className={fieldClass}
              >
                {AUDIENCES.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {newAudience === "Specific Course" && (
            <div>
              <label className={labelClass}>Course</label>
              <select
                value={newTarget}
                onChange={(e) => setNewTarget(e.target.value)}
                className={fieldClass}
              >
                {CANONICAL_COURSES.map((c) => (
                  <option key={c.code} value={`${c.code} ${c.title}`}>
                    {c.code} {c.title}
                  </option>
                ))}
              </select>
            </div>
          )}

          {newAudience === "Specific Department" && (
            <div>
              <label className={labelClass}>Department</label>
              <select
                value={newTarget}
                onChange={(e) => setNewTarget(e.target.value)}
                className={fieldClass}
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
            <label className={labelClass}>File</label>
            <input
              type="text"
              placeholder="e.g. Examination-Guidelines-2026.pdf"
              value={newFileName}
              onChange={(e) => setNewFileName(e.target.value)}
              className={fieldClass}
            />
            <div className="border-2 border-dashed border-slate-200 rounded-xl p-5 text-center bg-slate-50/50 hover:bg-slate-50 transition mt-3">
              <Upload className="w-6 h-6 text-slate-400 mx-auto mb-2" />
              <p className="text-xs font-semibold text-slate-700">
                Drag and drop your file here, or browse
              </p>
              <p className="text-[11px] text-slate-400 mt-1">
                Supports PDF, DOCX, XLSX (up to 25MB)
              </p>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-100">
            <DashboardButton
              variant="outline"
              onClick={() => setIsUploadModalOpen(false)}
            >
              Cancel
            </DashboardButton>
            <DashboardButton variant="primary" onClick={handleSaveUpload}>
              Upload Document
            </DashboardButton>
          </div>
        </div>
      </DashboardModal>
    </div>
  );
}
