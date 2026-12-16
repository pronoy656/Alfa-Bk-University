"use client";

import React, { useState } from "react";
import { CheckCircle2, Bell, GraduationCap, User } from "lucide-react";
import { GRADE_SCALE, GRADING_SCHEME_TEXT } from "./canonical";
import { adminUser } from "./navItems";

const inputClass =
  "w-full px-4 py-3 rounded-xl border border-slate-200 text-xs sm:text-sm font-medium text-slate-800 placeholder-slate-400 focus:outline-hidden focus:border-[#C69234] shadow-2xs transition";
const labelClass =
  "block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2";
const cardClass =
  "rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-7 shadow-2xs space-y-5";

function Toggle({
  label,
  description,
  value,
  onChange,
}: {
  label: string;
  description: string;
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-3 border-b border-slate-100 last:border-0">
      <div>
        <p className="text-xs sm:text-sm font-bold text-slate-800">{label}</p>
        <p className="text-[11px] text-slate-500 mt-0.5">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={value}
        aria-label={label}
        onClick={() => onChange(!value)}
        className={`relative w-11 h-6 rounded-full transition cursor-pointer shrink-0 ${
          value ? "bg-[#C69234]" : "bg-slate-200"
        }`}
      >
        <span
          className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all ${
            value ? "left-[22px]" : "left-0.5"
          }`}
        />
      </button>
    </div>
  );
}

export default function AdminSettingsView() {
  const [name, setName] = useState(adminUser.name);
  const [email, setEmail] = useState(adminUser.email);
  const [role, setRole] = useState(adminUser.role);
  const [phone, setPhone] = useState("+381 64 000 0001");
  const [office, setOffice] = useState("Registrar Office, Admin Block");

  const [notifyApplications, setNotifyApplications] = useState(true);
  const [notifyResults, setNotifyResults] = useState(true);
  const [notifyMessages, setNotifyMessages] = useState(true);
  const [notifyEvents, setNotifyEvents] = useState(false);
  const [emailDigest, setEmailDigest] = useState(false);

  const [currentSemester, setCurrentSemester] = useState("Fall 2026");
  const [academicYear, setAcademicYear] = useState("2026 - 2027");
  const [registrationOpen, setRegistrationOpen] = useState(true);
  const [resultPublishing, setResultPublishing] = useState(false);

  const [notification, setNotification] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3500);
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
          Settings
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 font-normal mt-1">
          Administrator profile, notification preferences, and academic configuration
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        <div className={cardClass}>
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#0B1E36] tracking-tight">
              Profile
            </h2>
            <User className="w-5 h-5 text-slate-400" />
          </div>
          <div className="flex items-center gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={adminUser.avatarUrl}
              alt={name}
              className="w-14 h-14 rounded-full object-cover ring-2 ring-slate-100"
            />
            <div>
              <p className="text-sm font-bold text-slate-900">{name}</p>
              <p className="text-xs text-slate-500">
                {role} · ID {adminUser.id}
              </p>
            </div>
          </div>
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              showToast("Profile settings saved.");
            }}
          >
            <div>
              <label className={labelClass}>Full Name</label>
              <input value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className={labelClass}>Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Phone</label>
                <input value={phone} onChange={(e) => setPhone(e.target.value)} className={inputClass} />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className={labelClass}>Role</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className={`${inputClass} cursor-pointer`}
                >
                  <option value="System Administrator">System Administrator</option>
                  <option value="Registrar">Registrar</option>
                  <option value="Exam Controller">Exam Controller</option>
                  <option value="Admission Officer">Admission Officer</option>
                </select>
              </div>
              <div>
                <label className={labelClass}>Office</label>
                <input value={office} onChange={(e) => setOffice(e.target.value)} className={inputClass} />
              </div>
            </div>
            <button
              type="submit"
              className="w-full py-3.5 px-4 rounded-xl bg-[#0B1E36] hover:bg-[#122844] text-white text-xs sm:text-sm font-bold tracking-wide shadow-xs transition cursor-pointer"
            >
              Save Profile
            </button>
          </form>
        </div>

        <div className="space-y-6">
          <div className={cardClass}>
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#0B1E36] tracking-tight">
                Notifications
              </h2>
              <Bell className="w-5 h-5 text-slate-400" />
            </div>
            <div>
              <Toggle
                label="New admission applications"
                description="Notify when an applicant submits the public Apply form"
                value={notifyApplications}
                onChange={setNotifyApplications}
              />
              <Toggle
                label="Result submissions"
                description="Notify when a teacher submits a grade sheet for approval"
                value={notifyResults}
                onChange={setNotifyResults}
              />
              <Toggle
                label="New messages"
                description="Notify on new student or teacher messages"
                value={notifyMessages}
                onChange={setNotifyMessages}
              />
              <Toggle
                label="Event registrations"
                description="Notify when someone registers for a public event"
                value={notifyEvents}
                onChange={setNotifyEvents}
              />
              <Toggle
                label="Weekly email digest"
                description="A summary of applications, results and registrations every Sunday"
                value={emailDigest}
                onChange={setEmailDigest}
              />
            </div>
            <button
              type="button"
              onClick={() => showToast("Notification preferences saved.")}
              className="w-full py-3.5 px-4 rounded-xl bg-[#0B1E36] hover:bg-[#122844] text-white text-xs sm:text-sm font-bold tracking-wide shadow-xs transition cursor-pointer"
            >
              Save Notifications
            </button>
          </div>

          <div className={cardClass}>
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#0B1E36] tracking-tight">
                Academic Settings
              </h2>
              <GraduationCap className="w-5 h-5 text-slate-400" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className={labelClass}>Current Semester</label>
                <select
                  value={currentSemester}
                  onChange={(e) => setCurrentSemester(e.target.value)}
                  className={`${inputClass} cursor-pointer`}
                >
                  <option value="Fall 2026">Fall 2026</option>
                  <option value="Spring 2027">Spring 2027</option>
                  <option value="Summer 2027">Summer 2027</option>
                </select>
              </div>
              <div>
                <label className={labelClass}>Academic Year</label>
                <input
                  value={academicYear}
                  onChange={(e) => setAcademicYear(e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>
            <div>
              <Toggle
                label="Course registration open"
                description="Allow students to register courses for the current semester"
                value={registrationOpen}
                onChange={setRegistrationOpen}
              />
              <Toggle
                label="Result publishing open"
                description="Allow approved grade sheets to be published to transcripts"
                value={resultPublishing}
                onChange={setResultPublishing}
              />
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-3">
              <div>
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                  Grading Scheme
                </span>
                <span className="text-sm font-extrabold text-[#0B1E36]">
                  {GRADING_SCHEME_TEXT}
                </span>
              </div>
              <div className="grid grid-cols-5 gap-2 text-center">
                {GRADE_SCALE.map((row) => (
                  <div
                    key={row.grade}
                    className="p-2 rounded-lg bg-white border border-slate-200/70"
                  >
                    <span className="block text-xs font-extrabold text-slate-900">
                      {row.grade}
                    </span>
                    <span className="block text-[10px] text-slate-500">
                      {row.grade === "F" ? "<40" : `${row.min}+`} · {row.gpa.toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                showToast(`Academic settings saved. Current semester: ${currentSemester}.`)
              }
              className="w-full py-3.5 px-4 rounded-xl bg-[#0B1E36] hover:bg-[#122844] text-white text-xs sm:text-sm font-bold tracking-wide shadow-xs transition cursor-pointer"
            >
              Save Academic Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
