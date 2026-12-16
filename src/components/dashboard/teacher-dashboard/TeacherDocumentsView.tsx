"use client";

import React, { useMemo, useState } from "react";
import { Search, Download, FileText, CheckCircle2, Users } from "lucide-react";

type DocumentCategory =
  | "Academic Calendar"
  | "Exam"
  | "Forms"
  | "Policies"
  | "Notices";

interface TeacherDocument {
  id: string;
  title: string;
  category: DocumentCategory;
  audience: string;
  fileType: "PDF" | "DOCX";
  size: string;
  uploadedDate: string;
}

const categories: Array<"All Categories" | DocumentCategory> = [
  "All Categories",
  "Academic Calendar",
  "Exam",
  "Forms",
  "Policies",
  "Notices",
];

const documents: TeacherDocument[] = [
  {
    id: "tdoc-1",
    title: "Academic Calendar 2026-27.pdf",
    category: "Academic Calendar",
    audience: "All Users",
    fileType: "PDF",
    size: "2.4 MB",
    uploadedDate: "Aug 15, 2026",
  },
  {
    id: "tdoc-2",
    title: "Final Exam Schedule - Fall 2026.pdf",
    category: "Exam",
    audience: "All Users",
    fileType: "PDF",
    size: "1.1 MB",
    uploadedDate: "Dec 01, 2026",
  },
  {
    id: "tdoc-3",
    title: "Exam Invigilation Duty Roster - Fall 2026.pdf",
    category: "Exam",
    audience: "All Teachers",
    fileType: "PDF",
    size: "640 KB",
    uploadedDate: "Dec 03, 2026",
  },
  {
    id: "tdoc-4",
    title: "Course Drop & Add Form.docx",
    category: "Forms",
    audience: "All Users",
    fileType: "DOCX",
    size: "450 KB",
    uploadedDate: "Sep 02, 2026",
  },
  {
    id: "tdoc-5",
    title: "Faculty Leave Application Form.docx",
    category: "Forms",
    audience: "All Teachers",
    fileType: "DOCX",
    size: "320 KB",
    uploadedDate: "Sep 10, 2026",
  },
  {
    id: "tdoc-6",
    title: "Grading Scale & Policies.pdf",
    category: "Policies",
    audience: "All Users",
    fileType: "PDF",
    size: "1.2 MB",
    uploadedDate: "Sep 20, 2026",
  },
  {
    id: "tdoc-7",
    title: "Academic Integrity Policy.pdf",
    category: "Policies",
    audience: "All Users",
    fileType: "PDF",
    size: "980 KB",
    uploadedDate: "Aug 28, 2026",
  },
  {
    id: "tdoc-8",
    title: "Faculty Meeting Notice - December 2026.pdf",
    category: "Notices",
    audience: "All Teachers",
    fileType: "PDF",
    size: "210 KB",
    uploadedDate: "Dec 05, 2026",
  },
];

export default function TeacherDocumentsView() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof categories)[number]>("All Categories");
  const [notice, setNotice] = useState<string | null>(null);

  const filteredDocuments = useMemo(
    () =>
      documents.filter((doc) => {
        const matchesCategory =
          selectedCategory === "All Categories" ||
          doc.category === selectedCategory;
        const q = searchQuery.toLowerCase();
        const matchesSearch =
          doc.title.toLowerCase().includes(q) ||
          doc.audience.toLowerCase().includes(q);
        return matchesCategory && matchesSearch;
      }),
    [searchQuery, selectedCategory]
  );

  const handleDownload = (doc: TeacherDocument) => {
    setNotice(
      `"${doc.title}" is listed in the library, but file downloads are not connected in this demo yet.`
    );
    setTimeout(() => setNotice(null), 4000);
  };

  return (
    <div className="w-full space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1E36] tracking-tight">
          Document Library
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-slate-500 font-medium">
          Official documents shared by the administration for faculty use
        </p>
      </div>

      {notice && (
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-800 flex items-center gap-3">
          <CheckCircle2 className="w-5 h-5 text-amber-600 shrink-0" />
          <p className="text-xs font-medium">{notice}</p>
        </div>
      )}

      <div className="rounded-3xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-2xs space-y-4">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search documents or audience..."
            className="w-full pl-9 pr-3.5 py-2.5 text-xs sm:text-sm rounded-xl bg-slate-50 border border-slate-200/60 focus:bg-white focus:outline-hidden focus:ring-1 focus:ring-[#C69234]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {categories.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition cursor-pointer ${
                  isSelected
                    ? "bg-[#0B1E36] text-white shadow-xs"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <p className="text-xs text-slate-400 font-medium">
          {filteredDocuments.length}{" "}
          {filteredDocuments.length === 1 ? "document" : "documents"} found
        </p>
      </div>

      <div className="rounded-3xl border border-slate-200/80 bg-white shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/60 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                <th className="py-3.5 px-4 sm:px-6">Document</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Audience</th>
                <th className="py-3.5 px-4">File</th>
                <th className="py-3.5 px-4">Uploaded</th>
                <th className="py-3.5 px-4 sm:px-6 text-right">Download</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredDocuments.map((doc) => (
                <tr key={doc.id} className="hover:bg-slate-50/60 transition">
                  <td className="py-4 px-4 sm:px-6">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-[#C69234]">
                        <FileText className="h-4 w-4" />
                      </span>
                      <span className="font-bold text-slate-900">
                        {doc.title}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 whitespace-nowrap">
                      {doc.category}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-slate-600">
                    <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                      <Users className="h-3.5 w-3.5 text-slate-400" />
                      {doc.audience}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-slate-600 whitespace-nowrap">
                    {doc.fileType} · {doc.size}
                  </td>
                  <td className="py-4 px-4 text-slate-600 whitespace-nowrap">
                    {doc.uploadedDate}
                  </td>
                  <td className="py-4 px-4 sm:px-6 text-right">
                    <button
                      type="button"
                      onClick={() => handleDownload(doc)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B1E36] hover:bg-[#152D4D] px-3.5 py-2 text-xs font-bold text-white transition cursor-pointer"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Download
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredDocuments.length === 0 && (
          <p className="p-10 text-center text-sm text-slate-500">
            No documents match your search and category filter.
          </p>
        )}
      </div>
    </div>
  );
}
