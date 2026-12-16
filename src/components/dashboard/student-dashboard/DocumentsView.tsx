"use client";

import React, { useState } from "react";
import { FileText, Download, Search } from "lucide-react";
import { studentDocuments, DOCUMENT_CATEGORIES } from "./studentMockData";

export default function DocumentsView() {
  const [category, setCategory] = useState<string>("All");
  const [search, setSearch] = useState("");

  const filtered = studentDocuments.filter((d) => {
    const q = search.trim().toLowerCase();
    return (
      (category === "All" || d.category === category) &&
      (!q || d.title.toLowerCase().includes(q) || d.description.toLowerCase().includes(q))
    );
  });

  return (
    <div className="w-full space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1E36] tracking-tight">Documents Library</h1>
        <p className="mt-1 text-xs sm:text-sm text-slate-500 font-medium">
          Official documents published by the university administration for students
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-3 lg:items-center">
        <div className="flex flex-wrap gap-2">
          {DOCUMENT_CATEGORIES.map((cat) => (
            <button key={cat} type="button" onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                category === cat
                  ? "bg-[#C69234] text-white shadow-2xs"
                  : "bg-white text-slate-700 border border-slate-200/80 hover:bg-slate-50"
              }`}>
              {cat}
            </button>
          ))}
        </div>
        <div className="relative lg:ml-auto lg:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="Search documents…"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-800 focus:outline-hidden focus:border-[#C69234]" />
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[760px]">
            <thead>
              <tr className="border-b border-slate-200">
                {["DOCUMENT", "CATEGORY", "AUDIENCE", "FILE", "PUBLISHED", ""].map((h) => (
                  <th key={h} className="py-4 px-6 text-[11px] font-bold text-slate-400 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((d) => (
                <tr key={d.id} className="hover:bg-slate-50/70 transition">
                  <td className="py-4 px-6">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center shrink-0">
                        <FileText className="w-5 h-5 text-[#C69234]" />
                      </div>
                      <div>
                        <p className="font-bold text-sm text-slate-900">{d.title}</p>
                        <p className="text-xs text-slate-400 mt-0.5 max-w-md">{d.description}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className="rounded-md bg-amber-50 text-amber-800 border border-amber-200/60 px-2.5 py-1 text-[11px] font-bold whitespace-nowrap">
                      {d.category}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-xs font-semibold text-slate-600 whitespace-nowrap">{d.audience}</td>
                  <td className="py-4 px-6 text-xs font-semibold text-slate-600 whitespace-nowrap">{d.fileType} · {d.fileSize}</td>
                  <td className="py-4 px-6 text-xs font-semibold text-slate-600 whitespace-nowrap">{d.date}</td>
                  <td className="py-4 px-6 text-right">
                    <button type="button" onClick={() => alert(`Downloading: ${d.title} (${d.fileType}, ${d.fileSize})`)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700 cursor-pointer">
                      <Download className="w-3.5 h-3.5" /> Download
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-xs text-slate-400">
                    No documents found in this category.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
