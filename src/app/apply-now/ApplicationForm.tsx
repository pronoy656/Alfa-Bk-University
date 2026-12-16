"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Send, FileText, PhoneCall, ClipboardCheck } from "lucide-react";

const programs = [
  "B.Sc. CSE",
  "B.Sc. EEE",
  "BBA",
  "BA English",
  "LL.B",
  "M.Sc. CSE",
  "MBA",
  "LL.M",
] as const;

const departments = ["CSE", "EEE", "BBA", "ENG", "LAW"] as const;

const programDepartment: Record<(typeof programs)[number], string> = {
  "B.Sc. CSE": "CSE",
  "B.Sc. EEE": "EEE",
  BBA: "BBA",
  "BA English": "ENG",
  "LL.B": "LAW",
  "M.Sc. CSE": "CSE",
  MBA: "BBA",
  "LL.M": "LAW",
};

const semesters = [
  "1st Semester",
  "2nd Semester",
  "3rd Semester",
  "4th Semester",
  "5th Semester",
  "6th Semester",
  "7th Semester",
  "8th Semester",
];

interface ApplicationFields {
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
}

const initialFields: ApplicationFields = {
  fullName: "",
  email: "",
  phone: "",
  dateOfBirth: "",
  gender: "",
  address: "",
  program: "",
  department: "",
  semester: "",
  previousInstitution: "",
  previousResult: "",
  guardianName: "",
  guardianPhone: "",
  statement: "",
};

const inputClassName =
  "w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-800 focus:border-blue-600 focus:outline-hidden focus:ring-1 focus:ring-blue-600";
const labelClassName = "text-slate-700 font-semibold block text-xs mb-1.5";
const errorClassName = "text-xs font-medium text-red-600 mt-1.5";

function isValidPhone(value: string) {
  return value.replace(/[^\d]/g, "").length >= 7;
}

export default function ApplicationForm() {
  const [fields, setFields] = useState<ApplicationFields>(initialFields);
  const [errors, setErrors] = useState<Partial<Record<keyof ApplicationFields, string>>>({});
  const [submitted, setSubmitted] = useState<ApplicationFields | null>(null);
  const [reference, setReference] = useState("");

  const updateField = (key: keyof ApplicationFields, value: string) => {
    setFields((prev) => {
      const next = { ...prev, [key]: value };
      if (key === "program") {
        next.department =
          programDepartment[value as (typeof programs)[number]] || prev.department;
      }
      return next;
    });
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = (): Partial<Record<keyof ApplicationFields, string>> => {
    const nextErrors: Partial<Record<keyof ApplicationFields, string>> = {};
    const required: Array<[keyof ApplicationFields, string]> = [
      ["fullName", "Full name is required."],
      ["email", "Email address is required."],
      ["phone", "Phone number is required."],
      ["dateOfBirth", "Date of birth is required."],
      ["gender", "Please select your gender."],
      ["address", "Address is required."],
      ["program", "Please select a program."],
      ["department", "Please select a department."],
      ["semester", "Please select a semester."],
      ["previousInstitution", "Previous institution is required."],
      ["previousResult", "Previous GPA / result is required."],
      ["guardianName", "Guardian name is required."],
      ["guardianPhone", "Guardian phone number is required."],
      ["statement", "Please write a short statement."],
    ];
    required.forEach(([key, message]) => {
      if (!fields[key].trim()) nextErrors[key] = message;
    });

    if (fields.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (fields.phone && !isValidPhone(fields.phone)) {
      nextErrors.phone = "Enter a valid phone number.";
    }
    if (fields.guardianPhone && !isValidPhone(fields.guardianPhone)) {
      nextErrors.guardianPhone = "Enter a valid guardian phone number.";
    }
    if (fields.dateOfBirth) {
      const dob = new Date(fields.dateOfBirth);
      const today = new Date();
      if (Number.isNaN(dob.getTime()) || dob >= today) {
        nextErrors.dateOfBirth = "Date of birth must be in the past.";
      }
    }
    if (fields.statement && fields.statement.trim().length < 50) {
      nextErrors.statement =
        "Please write at least 50 characters about why you want to join this program.";
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setReference(
      `APP-2026-${String(Date.now()).slice(-6)}`
    );
    setSubmitted({ ...fields });
  };

  const handleReset = () => {
    setFields(initialFields);
    setErrors({});
    setSubmitted(null);
    setReference("");
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 md:p-12 shadow-sm">
        <div className="flex items-start gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
            <CheckCircle2 className="h-6 w-6" />
          </span>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Application received, {submitted.fullName}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Your application for <strong>{submitted.program}</strong> (
              {submitted.department} department, {submitted.semester}) has been
              recorded in this form. Your application reference is{" "}
              <strong className="text-slate-900">{reference}</strong>. Keep this
              reference for any follow-up with the admissions office.
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              No confirmation email has been sent from this page. The admissions
              office will review your application and contact you using the
              phone number or email address you provided.
            </p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              icon: ClipboardCheck,
              title: "1. Application review",
              text: "The admissions office checks your program choice, previous institution, and result.",
            },
            {
              icon: FileText,
              title: "2. Document verification",
              text: "Prepare your academic transcripts, certificates, ID, and passport-size photographs for verification.",
            },
            {
              icon: PhoneCall,
              title: "3. Confirmation",
              text: "If you are eligible, the admissions office will contact you about enrollment and semester registration.",
            },
          ].map((step) => (
            <div
              key={step.title}
              className="rounded-xl border border-slate-200 bg-slate-50 p-5"
            >
              <step.icon className="h-5 w-5 text-blue-700" />
              <h3 className="mt-3 text-sm font-bold text-slate-900">
                {step.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {step.text}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/programs"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-700 text-sm font-semibold text-white hover:bg-blue-800 transition shadow-sm"
          >
            View Study Programs
          </Link>
          <Link
            href="/university/contact"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 transition"
          >
            Contact Admissions Office
          </Link>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-100 transition cursor-pointer"
          >
            Submit Another Application
          </button>
        </div>
      </div>
    );
  }

  const fieldError = (key: keyof ApplicationFields) =>
    errors[key] ? <p className={errorClassName}>{errors[key]}</p> : null;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-slate-200 bg-white p-8 md:p-12 shadow-sm space-y-8"
    >
      <div>
        <h2 className="text-lg font-bold text-slate-900">
          Personal Information
        </h2>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="fullName" className={labelClassName}>
              Full Name *
            </label>
            <input
              id="fullName"
              type="text"
              value={fields.fullName}
              onChange={(e) => updateField("fullName", e.target.value)}
              aria-invalid={Boolean(errors.fullName)}
              className={inputClassName}
              placeholder="e.g. Shahriar Kabir"
            />
            {fieldError("fullName")}
          </div>
          <div>
            <label htmlFor="email" className={labelClassName}>
              Email Address *
            </label>
            <input
              id="email"
              type="email"
              value={fields.email}
              onChange={(e) => updateField("email", e.target.value)}
              aria-invalid={Boolean(errors.email)}
              className={inputClassName}
              placeholder="you@example.com"
            />
            {fieldError("email")}
          </div>
          <div>
            <label htmlFor="phone" className={labelClassName}>
              Phone Number *
            </label>
            <input
              id="phone"
              type="tel"
              value={fields.phone}
              onChange={(e) => updateField("phone", e.target.value)}
              aria-invalid={Boolean(errors.phone)}
              className={inputClassName}
              placeholder="+381 64 123 4567"
            />
            {fieldError("phone")}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="dateOfBirth" className={labelClassName}>
                Date of Birth *
              </label>
              <input
                id="dateOfBirth"
                type="date"
                value={fields.dateOfBirth}
                onChange={(e) => updateField("dateOfBirth", e.target.value)}
                aria-invalid={Boolean(errors.dateOfBirth)}
                className={inputClassName}
              />
              {fieldError("dateOfBirth")}
            </div>
            <div>
              <label htmlFor="gender" className={labelClassName}>
                Gender *
              </label>
              <select
                id="gender"
                value={fields.gender}
                onChange={(e) => updateField("gender", e.target.value)}
                aria-invalid={Boolean(errors.gender)}
                className={inputClassName}
              >
                <option value="">Select</option>
                <option value="Female">Female</option>
                <option value="Male">Male</option>
                <option value="Other">Other</option>
                <option value="Prefer not to say">Prefer not to say</option>
              </select>
              {fieldError("gender")}
            </div>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="address" className={labelClassName}>
              Address *
            </label>
            <input
              id="address"
              type="text"
              value={fields.address}
              onChange={(e) => updateField("address", e.target.value)}
              aria-invalid={Boolean(errors.address)}
              className={inputClassName}
              placeholder="House / street, city, country"
            />
            {fieldError("address")}
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-lg font-bold text-slate-900">
          Program Information
        </h2>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div>
            <label htmlFor="program" className={labelClassName}>
              Program *
            </label>
            <select
              id="program"
              value={fields.program}
              onChange={(e) => updateField("program", e.target.value)}
              aria-invalid={Boolean(errors.program)}
              className={inputClassName}
            >
              <option value="">Select a program</option>
              {programs.map((program) => (
                <option key={program} value={program}>
                  {program}
                </option>
              ))}
            </select>
            {fieldError("program")}
          </div>
          <div>
            <label htmlFor="department" className={labelClassName}>
              Department *
            </label>
            <select
              id="department"
              value={fields.department}
              onChange={(e) => updateField("department", e.target.value)}
              aria-invalid={Boolean(errors.department)}
              className={inputClassName}
            >
              <option value="">Select a department</option>
              {departments.map((department) => (
                <option key={department} value={department}>
                  {department}
                </option>
              ))}
            </select>
            {fieldError("department")}
          </div>
          <div>
            <label htmlFor="semester" className={labelClassName}>
              Applying for Semester *
            </label>
            <select
              id="semester"
              value={fields.semester}
              onChange={(e) => updateField("semester", e.target.value)}
              aria-invalid={Boolean(errors.semester)}
              className={inputClassName}
            >
              <option value="">Select a semester</option>
              {semesters.map((semester) => (
                <option key={semester} value={semester}>
                  {semester}
                </option>
              ))}
            </select>
            {fieldError("semester")}
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-lg font-bold text-slate-900">
          Previous Education
        </h2>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="previousInstitution" className={labelClassName}>
              Previous Institution *
            </label>
            <input
              id="previousInstitution"
              type="text"
              value={fields.previousInstitution}
              onChange={(e) =>
                updateField("previousInstitution", e.target.value)
              }
              aria-invalid={Boolean(errors.previousInstitution)}
              className={inputClassName}
              placeholder="School / college / university name"
            />
            {fieldError("previousInstitution")}
          </div>
          <div>
            <label htmlFor="previousResult" className={labelClassName}>
              Previous GPA / Result *
            </label>
            <input
              id="previousResult"
              type="text"
              value={fields.previousResult}
              onChange={(e) => updateField("previousResult", e.target.value)}
              aria-invalid={Boolean(errors.previousResult)}
              className={inputClassName}
              placeholder="e.g. 4.50 / 5.00"
            />
            {fieldError("previousResult")}
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-lg font-bold text-slate-900">
          Guardian Information
        </h2>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="guardianName" className={labelClassName}>
              Guardian Name *
            </label>
            <input
              id="guardianName"
              type="text"
              value={fields.guardianName}
              onChange={(e) => updateField("guardianName", e.target.value)}
              aria-invalid={Boolean(errors.guardianName)}
              className={inputClassName}
            />
            {fieldError("guardianName")}
          </div>
          <div>
            <label htmlFor="guardianPhone" className={labelClassName}>
              Guardian Phone *
            </label>
            <input
              id="guardianPhone"
              type="tel"
              value={fields.guardianPhone}
              onChange={(e) => updateField("guardianPhone", e.target.value)}
              aria-invalid={Boolean(errors.guardianPhone)}
              className={inputClassName}
              placeholder="+381 64 987 6543"
            />
            {fieldError("guardianPhone")}
          </div>
        </div>
      </div>

      <div>
        <label htmlFor="statement" className={labelClassName}>
          Statement of Purpose *
        </label>
        <textarea
          id="statement"
          rows={5}
          value={fields.statement}
          onChange={(e) => updateField("statement", e.target.value)}
          aria-invalid={Boolean(errors.statement)}
          className={inputClassName}
          placeholder="Tell us why you want to join this program and what you hope to achieve (at least 50 characters)."
        />
        <p className="text-[11px] text-slate-400 mt-1.5">
          {fields.statement.trim().length} characters
        </p>
        {fieldError("statement")}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-100 pt-6">
        <p className="text-xs text-slate-500 max-w-md">
          By submitting, you confirm the information above is correct. The
          admissions office will contact you about document verification and
          enrollment.
        </p>
        <button
          type="submit"
          className="inline-flex shrink-0 items-center justify-center gap-2 px-6 py-3 rounded-xl bg-blue-700 text-sm font-semibold text-white hover:bg-blue-800 transition shadow-sm cursor-pointer"
        >
          <Send className="h-4 w-4" />
          Submit Application
        </button>
      </div>
    </form>
  );
}
