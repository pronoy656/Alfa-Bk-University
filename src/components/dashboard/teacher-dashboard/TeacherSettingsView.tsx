"use client";

import React, { useState } from "react";
import {
  User,
  BookOpen,
  Clock,
  Bell,
  Lock,
  Save,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";

const officialRecord = [
  { label: "Full Name", value: "Dr. Mohammad Rahman" },
  { label: "Employee ID", value: "FAC-CSE-018" },
  { label: "Department", value: "CSE" },
  { label: "Designation", value: "Professor" },
  { label: "Specialization", value: "Database Management Systems" },
  { label: "University Email", value: "mohammad.rahman@alfa.edu.rs" },
  { label: "Employment Type", value: "Full-time" },
  { label: "Status", value: "Active" },
];

const assignedCourses = [
  { code: "CSE-305", title: "Database Management Systems" },
  { code: "CSE-311", title: "Software Engineering" },
  { code: "CSE-315", title: "Computer Networks" },
  { code: "CSE-201", title: "Data Structures" },
];

const weekDays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"];

interface NotificationPreference {
  id: string;
  label: string;
  description: string;
  enabled: boolean;
}

const inputClassName =
  "w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 focus:border-[#C69234] focus:outline-hidden";

export default function TeacherSettingsView() {
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [contact, setContact] = useState({
    phone: "+381 64 111 2233",
    office: "Faculty Office 412",
    officeDay: "Thursday",
    officeStart: "11:00",
    officeEnd: "13:00",
  });
  const [notifications, setNotifications] = useState<NotificationPreference[]>([
    {
      id: "messages",
      label: "Student Messages",
      description: "When a student sends you a new message",
      enabled: true,
    },
    {
      id: "announcements",
      label: "Announcements & Notices",
      description: "University and department announcements",
      enabled: true,
    },
    {
      id: "exam-duties",
      label: "Exam Duties",
      description: "New or changed invigilation assignments",
      enabled: true,
    },
    {
      id: "submissions",
      label: "Assignment Submissions",
      description: "When students submit work for your courses",
      enabled: false,
    },
  ]);
  const [passwords, setPasswords] = useState({
    current: "",
    next: "",
    confirm: "",
  });
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [passwordSuccess, setPasswordSuccess] = useState(false);

  const showSaved = () => {
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showSaved();
  };

  const toggleNotification = (id: string) => {
    setNotifications((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, enabled: !item.enabled } : item
      )
    );
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordSuccess(false);
    if (!passwords.current) {
      setPasswordError("Enter your current password.");
      return;
    }
    if (passwords.next.length < 8) {
      setPasswordError("New password must be at least 8 characters long.");
      return;
    }
    if (passwords.next !== passwords.confirm) {
      setPasswordError("New password and confirmation do not match.");
      return;
    }
    setPasswordError(null);
    setPasswords({ current: "", next: "", confirm: "" });
    setPasswordSuccess(true);
  };

  return (
    <div className="w-full space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1E36] tracking-tight">
          Account & Profile Settings
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-slate-500 font-medium">
          Your faculty record, contact details, office hours, and notification
          preferences
        </p>
      </div>

      {saveSuccess && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center gap-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <p className="text-xs">
            <strong className="font-bold">Changes saved for this session.</strong>{" "}
            Contact details and office hours have been updated in the form
            below.
          </p>
        </div>
      )}

      {/* Profile Overview Card */}
      <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-2xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <img
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&q=80"
            alt="Dr. Mohammad Rahman"
            className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover ring-4 ring-slate-100 shadow-xs"
          />
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                Dr. Mohammad Rahman
              </h2>
              <span className="rounded-full bg-amber-50 text-amber-800 border border-amber-200/60 px-2.5 py-0.5 text-[11px] font-bold">
                FAC-CSE-018
              </span>
            </div>
            <p className="text-xs sm:text-sm font-medium text-slate-600">
              Professor · Department of CSE
            </p>
            <p className="text-xs text-slate-400">
              mohammad.rahman@alfa.edu.rs
            </p>
          </div>
        </div>
        <span className="rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1.5 text-xs font-bold">
          Faculty Status: Active
        </span>
      </div>

      {/* Official Faculty Record (admin-maintained, read-only) */}
      <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-2xs space-y-4">
        <div className="flex items-center gap-2.5 pb-2 border-b border-slate-100">
          <ShieldCheck className="w-5 h-5 text-[#C69234]" />
          <h3 className="text-base font-bold text-slate-900">
            Official Faculty Record
          </h3>
        </div>
        <p className="text-xs text-slate-500">
          These fields are maintained by the administration. Contact the
          registrar office if any official detail needs correction.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-xs">
          {officialRecord.map((field) => (
            <div key={field.label} className="space-y-1">
              <label className="text-slate-500 font-medium block">
                {field.label}
              </label>
              <input
                type="text"
                disabled
                value={field.value}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-100 text-slate-600 cursor-not-allowed"
              />
            </div>
          ))}
        </div>

        <div className="pt-2">
          <div className="flex items-center gap-2 mb-3">
            <BookOpen className="w-4 h-4 text-[#C69234]" />
            <h4 className="text-sm font-bold text-slate-900">
              Assigned Courses
            </h4>
          </div>
          <div className="flex flex-wrap gap-2">
            {assignedCourses.map((course) => (
              <span
                key={course.code}
                className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700"
              >
                {course.code} · {course.title}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Editable Contact & Office Hours */}
      <form
        onSubmit={handleContactSubmit}
        className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-2xs space-y-4"
      >
        <div className="flex items-center gap-2.5 pb-2 border-b border-slate-100">
          <User className="w-5 h-5 text-[#C69234]" />
          <h3 className="text-base font-bold text-slate-900">
            Contact & Office Hours
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
          <div className="space-y-1">
            <label className="text-slate-700 font-semibold block">
              Mobile Phone Number
            </label>
            <input
              type="tel"
              required
              value={contact.phone}
              onChange={(e) =>
                setContact({ ...contact, phone: e.target.value })
              }
              className={inputClassName}
            />
          </div>
          <div className="space-y-1">
            <label className="text-slate-700 font-semibold block">
              Office Room
            </label>
            <input
              type="text"
              required
              value={contact.office}
              onChange={(e) =>
                setContact({ ...contact, office: e.target.value })
              }
              className={inputClassName}
            />
          </div>
          <div className="space-y-1">
            <label className="text-slate-700 font-semibold block">
              Office Hours Day
            </label>
            <select
              value={contact.officeDay}
              onChange={(e) =>
                setContact({ ...contact, officeDay: e.target.value })
              }
              className={inputClassName}
            >
              {weekDays.map((day) => (
                <option key={day} value={day}>
                  {day}
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-slate-700 font-semibold flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-slate-400" /> Start
              </label>
              <input
                type="time"
                required
                value={contact.officeStart}
                onChange={(e) =>
                  setContact({ ...contact, officeStart: e.target.value })
                }
                className={inputClassName}
              />
            </div>
            <div className="space-y-1">
              <label className="text-slate-700 font-semibold flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-slate-400" /> End
              </label>
              <input
                type="time"
                required
                value={contact.officeEnd}
                onChange={(e) =>
                  setContact({ ...contact, officeEnd: e.target.value })
                }
                className={inputClassName}
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-1">
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#C69234] hover:bg-[#B87A1E] px-5 py-2.5 text-xs font-bold text-white shadow-2xs transition active:scale-95 cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            Save Contact & Office Hours
          </button>
        </div>
      </form>

      {/* Notification Preferences */}
      <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-2xs space-y-4">
        <div className="flex items-center gap-2.5 pb-2 border-b border-slate-100">
          <Bell className="w-5 h-5 text-[#C69234]" />
          <h3 className="text-base font-bold text-slate-900">
            Notification Preferences
          </h3>
        </div>
        <div className="divide-y divide-slate-100">
          {notifications.map((item) => (
            <div
              key={item.id}
              className="py-4 first:pt-1 last:pb-1 flex items-center justify-between gap-4"
            >
              <div>
                <p className="text-xs sm:text-sm font-bold text-slate-900">
                  {item.label}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  {item.description}
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={item.enabled}
                aria-label={item.label}
                onClick={() => toggleNotification(item.id)}
                className={`relative h-6 w-11 shrink-0 rounded-full transition cursor-pointer ${
                  item.enabled ? "bg-[#C69234]" : "bg-slate-200"
                }`}
              >
                <span
                  className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${
                    item.enabled ? "left-[22px]" : "left-0.5"
                  }`}
                />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Change Password */}
      <form
        onSubmit={handlePasswordSubmit}
        className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-2xs space-y-4"
      >
        <div className="flex items-center gap-2.5 pb-2 border-b border-slate-100">
          <Lock className="w-5 h-5 text-[#C69234]" />
          <h3 className="text-base font-bold text-slate-900">
            Change Password
          </h3>
        </div>

        {passwordError && (
          <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs font-medium text-red-700">
            {passwordError}
          </div>
        )}
        {passwordSuccess && (
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-medium text-emerald-700 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            Password updated for this session.
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 text-xs">
          <div className="space-y-1">
            <label className="text-slate-700 font-semibold block">
              Current Password
            </label>
            <input
              type="password"
              autoComplete="current-password"
              value={passwords.current}
              onChange={(e) =>
                setPasswords({ ...passwords, current: e.target.value })
              }
              className={inputClassName}
            />
          </div>
          <div className="space-y-1">
            <label className="text-slate-700 font-semibold block">
              New Password
            </label>
            <input
              type="password"
              autoComplete="new-password"
              value={passwords.next}
              onChange={(e) =>
                setPasswords({ ...passwords, next: e.target.value })
              }
              className={inputClassName}
            />
          </div>
          <div className="space-y-1">
            <label className="text-slate-700 font-semibold block">
              Confirm New Password
            </label>
            <input
              type="password"
              autoComplete="new-password"
              value={passwords.confirm}
              onChange={(e) =>
                setPasswords({ ...passwords, confirm: e.target.value })
              }
              className={inputClassName}
            />
          </div>
        </div>

        <div className="flex justify-end pt-1">
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B1E36] hover:bg-[#152D4D] px-5 py-2.5 text-xs font-bold text-white transition active:scale-95 cursor-pointer"
          >
            <Lock className="w-3.5 h-3.5" />
            Update Password
          </button>
        </div>
      </form>
    </div>
  );
}
