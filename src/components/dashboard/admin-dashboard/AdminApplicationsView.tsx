"use client";

import React, { useMemo, useState } from "react";
import { Search, Eye, CheckCircle2, ChevronDown } from "lucide-react";
import { DashboardModal, DashboardButton } from "@/components/shared";
import { DEPARTMENTS, PROGRAMS } from "./canonical";

export type ApplicationStatus =
  | "Pending"
  | "Under Review"
  | "Approved"
  | "Rejected";

export interface AdmissionApplication {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: string;
  address: string;
  program: string;
  department: string;
  semester: string;
  previousInstitution: string;
  previousResult: string;
  guardianName: string;
  guardianPhone: string;
  statement: string;
  appliedDate: string;
  status: ApplicationStatus;
}

const initialApplications: AdmissionApplication[] = [
  {
    id: "APP-2026-001",
    fullName: "Ariful Islam",
    email: "ariful.islam@gmail.com",
    phone: "+880 1712 345678",
    dateOfBirth: "Mar 14, 2006",
    gender: "Male",
    address: "House 12, Road 5, Mirpur, Dhaka",
    program: "B.Sc. CSE",
    department: "CSE",
    semester: "Fall 2026",
    previousInstitution: "Dhaka College",
    previousResult: "HSC GPA 5.00",
    guardianName: "Md. Rafiqul Islam",
    guardianPhone: "+880 1812 345678",
    statement:
      "I want to study computer science to build software that solves everyday problems for small businesses in Bangladesh.",
    appliedDate: "Nov 02, 2026",
    status: "Pending",
  },
  {
    id: "APP-2026-002",
    fullName: "Sadia Rahman",
    email: "sadia.rahman@gmail.com",
    phone: "+880 1912 456789",
    dateOfBirth: "Jul 08, 2005",
    gender: "Female",
    address: "Flat 4B, Dhanmondi, Dhaka",
    program: "BBA",
    department: "BBA",
    semester: "Fall 2026",
    previousInstitution: "Viqarunnisa Noon School and College",
    previousResult: "HSC GPA 4.92",
    guardianName: "Shafiqur Rahman",
    guardianPhone: "+880 1715 456789",
    statement:
      "I am interested in marketing and entrepreneurship and hope to launch my own brand after graduation.",
    appliedDate: "Nov 03, 2026",
    status: "Under Review",
  },
  {
    id: "APP-2026-003",
    fullName: "Tanvir Ahmed",
    email: "tanvir.ahmed@outlook.com",
    phone: "+880 1612 567890",
    dateOfBirth: "Jan 25, 2004",
    gender: "Male",
    address: "Uttara Sector 11, Dhaka",
    program: "M.Sc. CSE",
    department: "CSE",
    semester: "Spring 2027",
    previousInstitution: "Alfa BK University",
    previousResult: "B.Sc. CGPA 3.71",
    guardianName: "Nasrin Ahmed",
    guardianPhone: "+880 1911 567890",
    statement:
      "After two years in industry I want to deepen my research skills in artificial intelligence and data systems.",
    appliedDate: "Nov 05, 2026",
    status: "Approved",
  },
  {
    id: "APP-2026-004",
    fullName: "Farhana Chowdhury",
    email: "farhana.chowdhury@gmail.com",
    phone: "+880 1512 678901",
    dateOfBirth: "Sep 19, 2006",
    gender: "Female",
    address: "Chawkbazar, Chattogram",
    program: "LL.B",
    department: "LAW",
    semester: "Fall 2026",
    previousInstitution: "Chattogram College",
    previousResult: "HSC GPA 4.75",
    guardianName: "Abdul Karim Chowdhury",
    guardianPhone: "+880 1819 678901",
    statement:
      "I want to study law to work for legal aid and access to justice in my home district.",
    appliedDate: "Nov 06, 2026",
    status: "Pending",
  },
  {
    id: "APP-2026-005",
    fullName: "Mehedi Hasan",
    email: "mehedi.hasan@gmail.com",
    phone: "+880 1312 789012",
    dateOfBirth: "May 30, 2005",
    gender: "Male",
    address: "Sonadanga, Khulna",
    program: "B.Sc. EEE",
    department: "EEE",
    semester: "Fall 2026",
    previousInstitution: "Khulna Public College",
    previousResult: "HSC GPA 4.83",
    guardianName: "Harunur Rashid",
    guardianPhone: "+880 1713 789012",
    statement:
      "Electrical engineering fascinates me, especially renewable energy systems for rural communities.",
    appliedDate: "Nov 08, 2026",
    status: "Under Review",
  },
  {
    id: "APP-2026-006",
    fullName: "Nusrat Jahan Mim",
    email: "nusrat.mim@gmail.com",
    phone: "+880 1412 890123",
    dateOfBirth: "Dec 02, 2006",
    gender: "Female",
    address: "Rajshahi Court Station Road, Rajshahi",
    program: "BA English",
    department: "ENG",
    semester: "Spring 2027",
    previousInstitution: "Rajshahi College",
    previousResult: "HSC GPA 4.58",
    guardianName: "Jahanara Begum",
    guardianPhone: "+880 1914 890123",
    statement:
      "I love literature and want to become an English teacher and translator.",
    appliedDate: "Nov 10, 2026",
    status: "Rejected",
  },
  {
    id: "APP-2026-007",
    fullName: "Rakibul Hasan",
    email: "rakibul.hasan@gmail.com",
    phone: "+880 1712 901234",
    dateOfBirth: "Apr 11, 2003",
    gender: "Male",
    address: "Banani, Dhaka",
    program: "MBA",
    department: "BBA",
    semester: "Spring 2027",
    previousInstitution: "Alfa BK University",
    previousResult: "BBA CGPA 3.45",
    guardianName: "Mizanur Rahman",
    guardianPhone: "+880 1817 901234",
    statement:
      "An MBA will help me move into a management role in the banking sector.",
    appliedDate: "Nov 12, 2026",
    status: "Pending",
  },
];

const STATUS_STYLES: Record<ApplicationStatus, string> = {
  Pending: "bg-amber-50 text-amber-700 border-amber-200/60",
  "Under Review": "bg-blue-50 text-blue-700 border-blue-200/60",
  Approved: "bg-emerald-50 text-emerald-700 border-emerald-200/60",
  Rejected: "bg-red-50 text-red-600 border-red-200/60",
};

const selectClass =
  "w-full appearance-none rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 pr-8 text-xs font-semibold text-slate-700 shadow-2xs focus:outline-hidden focus:border-[#C69234] cursor-pointer";

export default function AdminApplicationsView() {
  const [applications, setApplications] =
    useState<AdmissionApplication[]>(initialApplications);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Statuses");
  const [deptFilter, setDeptFilter] = useState("All Departments");
  const [programFilter, setProgramFilter] = useState("All Programs");
  const [viewApplication, setViewApplication] =
    useState<AdmissionApplication | null>(null);
  const [notification, setNotification] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const filtered = useMemo(
    () =>
      applications.filter((a) => {
        const q = searchQuery.toLowerCase();
        return (
          (a.fullName.toLowerCase().includes(q) ||
            a.email.toLowerCase().includes(q) ||
            a.id.toLowerCase().includes(q)) &&
          (statusFilter === "All Statuses" || a.status === statusFilter) &&
          (deptFilter === "All Departments" || a.department === deptFilter) &&
          (programFilter === "All Programs" || a.program === programFilter)
        );
      }),
    [applications, searchQuery, statusFilter, deptFilter, programFilter]
  );

  const updateStatus = (id: string, status: ApplicationStatus) => {
    setApplications((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status } : a))
    );
    setViewApplication((prev) =>
      prev && prev.id === id ? { ...prev, status } : prev
    );
    showToast(`Application ${id} marked as ${status}.`);
  };

  const detailFields: [string, (a: AdmissionApplication) => string][] = [
    ["Full Name", (a) => a.fullName],
    ["Email", (a) => a.email],
    ["Phone", (a) => a.phone],
    ["Date of Birth", (a) => a.dateOfBirth],
    ["Gender", (a) => a.gender],
    ["Address", (a) => a.address],
    ["Program", (a) => a.program],
    ["Department", (a) => a.department],
    ["Semester", (a) => a.semester],
    ["Previous Institution", (a) => a.previousInstitution],
    ["GPA / Result", (a) => a.previousResult],
    ["Guardian Name", (a) => a.guardianName],
    ["Guardian Phone", (a) => a.guardianPhone],
    ["Applied Date", (a) => a.appliedDate],
    ["Status", (a) => a.status],
  ];

  return (
    <div className="w-full space-y-5">
      {notification && (
        <div className="fixed top-20 right-8 z-50 rounded-2xl bg-emerald-600 text-white px-5 py-3 shadow-lg flex items-center gap-2 text-sm font-bold animate-in fade-in slide-in-from-top-4 duration-200">
          <CheckCircle2 className="w-5 h-5" />
          <span>{notification}</span>
        </div>
      )}

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1E36] tracking-tight">
            Admission Applications
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
            Applications submitted through the public Apply form, awaiting review
          </p>
        </div>
        <div className="relative min-w-[260px] lg:min-w-[320px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by applicant, email or ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs text-slate-800 placeholder:text-slate-400 focus:outline-hidden focus:border-[#C69234] shadow-2xs"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {[
          {
            label: "Status",
            value: statusFilter,
            set: setStatusFilter,
            options: ["All Statuses", "Pending", "Under Review", "Approved", "Rejected"],
          },
          {
            label: "Department",
            value: deptFilter,
            set: setDeptFilter,
            options: ["All Departments", ...DEPARTMENTS],
          },
          {
            label: "Program",
            value: programFilter,
            set: setProgramFilter,
            options: ["All Programs", ...PROGRAMS],
          },
        ].map((f) => (
          <div key={f.label}>
            <span className="block text-[11px] font-semibold text-slate-400 mb-1 ml-0.5">
              {f.label}
            </span>
            <div className="relative">
              <select
                value={f.value}
                onChange={(e) => f.set(e.target.value)}
                className={selectClass}
              >
                {f.options.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-slate-200/80 bg-white shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-100 text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                <th className="py-3.5 px-4 sm:px-6">Applicant</th>
                <th className="py-3.5 px-4 sm:px-6">Program</th>
                <th className="py-3.5 px-4 sm:px-6">Department</th>
                <th className="py-3.5 px-4 sm:px-6">Semester</th>
                <th className="py-3.5 px-4 sm:px-6">Applied Date</th>
                <th className="py-3.5 px-4 sm:px-6">Status</th>
                <th className="py-3.5 px-4 sm:px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs font-medium text-slate-700">
              {filtered.length > 0 ? (
                filtered.map((a) => (
                  <tr key={a.id} className="hover:bg-slate-50/60 transition">
                    <td className="py-4 px-4 sm:px-6 whitespace-nowrap">
                      <span className="block font-semibold text-slate-900">{a.fullName}</span>
                      <span className="block text-[11px] text-slate-400">{a.email}</span>
                    </td>
                    <td className="py-4 px-4 sm:px-6 whitespace-nowrap">{a.program}</td>
                    <td className="py-4 px-4 sm:px-6">{a.department}</td>
                    <td className="py-4 px-4 sm:px-6 whitespace-nowrap">{a.semester}</td>
                    <td className="py-4 px-4 sm:px-6 whitespace-nowrap">{a.appliedDate}</td>
                    <td className="py-4 px-4 sm:px-6 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold border ${STATUS_STYLES[a.status]}`}
                      >
                        {a.status}
                      </span>
                    </td>
                    <td className="py-4 px-4 sm:px-6 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setViewApplication(a)}
                          title="View Application"
                          className="text-[#C69234] hover:text-[#9E7321] transition p-1 hover:bg-amber-50 rounded-lg cursor-pointer"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <select
                          aria-label={`Set status for ${a.fullName}`}
                          value={a.status}
                          onChange={(e) =>
                            updateStatus(a.id, e.target.value as ApplicationStatus)
                          }
                          className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-[11px] font-semibold text-slate-700 focus:outline-hidden focus:border-[#C69234] cursor-pointer"
                        >
                          <option value="Pending">Pending</option>
                          <option value="Under Review">Under Review</option>
                          <option value="Approved">Approved</option>
                          <option value="Rejected">Rejected</option>
                        </select>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400 text-xs">
                    No applications match the current filter criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <DashboardModal
        isOpen={!!viewApplication}
        onClose={() => setViewApplication(null)}
        title={viewApplication?.fullName || "Application Details"}
        subtitle={`Application ID: ${viewApplication?.id || ""}`}
        badge="Admission Application"
        badgeColor="gold"
        maxWidth="lg"
        footerActions={
          <DashboardButton
            variant="secondary"
            size="sm"
            onClick={() => setViewApplication(null)}
          >
            Close
          </DashboardButton>
        }
      >
        {viewApplication && (
          <div className="space-y-4 text-xs">
            <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
              {detailFields.map(([label, get]) => (
                <div key={label}>
                  <span className="text-slate-400 block">{label}</span>
                  <span className="font-semibold text-slate-800">{get(viewApplication)}</span>
                </div>
              ))}
            </div>
            <div className="p-4 rounded-xl border border-slate-200/80">
              <span className="text-slate-400 block mb-1">Personal Statement</span>
              <p className="text-slate-700 leading-relaxed">{viewApplication.statement}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-bold text-slate-700 mr-1">Set Status:</span>
              {(["Pending", "Under Review", "Approved", "Rejected"] as ApplicationStatus[]).map(
                (s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => updateStatus(viewApplication.id, s)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                      viewApplication.status === s
                        ? "bg-[#0B1E36] text-white border-[#0B1E36]"
                        : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    {s}
                  </button>
                )
              )}
            </div>
          </div>
        )}
      </DashboardModal>
    </div>
  );
}
