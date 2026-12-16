// Canonical vocabularies shared across the admin dashboard.
// Keep every admin form, filter, table and detail view on these values.

export const DEPARTMENTS = ["CSE", "EEE", "BBA", "ENG", "LAW"] as const;

export const PROGRAMS = [
  "B.Sc. CSE",
  "B.Sc. EEE",
  "BBA",
  "BA English",
  "LL.B",
  "M.Sc. CSE",
  "MBA",
  "LL.M",
] as const;

export const CANONICAL_COURSES = [
  { code: "CSE-305", title: "Database Management Systems" },
  { code: "CSE-311", title: "Software Engineering" },
  { code: "CSE-315", title: "Computer Networks" },
  { code: "CSE-320", title: "Web Development" },
  { code: "CSE-201", title: "Data Structures" },
  { code: "CSE-401", title: "Artificial Intelligence" },
] as const;

export const TEACHER_ROSTER = [
  "Dr. Mohammad Rahman",
  "Prof. Dr. Milan Stanković",
  "Doc. Dr. Jelena Novak",
  "Dr. Hasan Mahmud",
  "Ms. Farhana Sultana",
  "Prof. Dr. Israt Jahan",
  "Dr. Tanvir Anjum",
  "Dr. Syeda Sultana",
  "Mr. Tariqul Islam",
  "Dr. Nusrat Jahan",
  "Kamrul Hasan",
  "Ms. Sultana Ahmed",
  "Farhana Yasmin",
] as const;

export const CLASS_DAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
] as const;

export const NOTICE_CATEGORIES = [
  "Exam",
  "Academic",
  "Administrative",
  "Event",
] as const;

export const AUDIENCES = [
  "All Students",
  "All Teachers",
  "All Users",
  "Specific Course",
  "Specific Department",
] as const;

export const EXAM_TYPES = [
  "Midterm",
  "Final",
  "Practical-Viva",
  "Supplementary",
  "Quiz",
] as const;

export const DOCUMENT_CATEGORIES = [
  "Academic Calendar",
  "Exam",
  "Forms",
  "Policies",
  "Notices",
] as const;

export const GRADING_SCHEME_TEXT =
  "Assignment 10 + Quiz 10 + Midterm 30 + Final 50 = 100";

export const GRADE_SCALE: { grade: string; min: number; gpa: number }[] = [
  { grade: "A+", min: 80, gpa: 4.0 },
  { grade: "A", min: 75, gpa: 3.75 },
  { grade: "A-", min: 70, gpa: 3.5 },
  { grade: "B+", min: 65, gpa: 3.25 },
  { grade: "B", min: 60, gpa: 3.0 },
  { grade: "B-", min: 55, gpa: 2.75 },
  { grade: "C+", min: 50, gpa: 2.5 },
  { grade: "C", min: 45, gpa: 2.25 },
  { grade: "D", min: 40, gpa: 2.0 },
  { grade: "F", min: 0, gpa: 0.0 },
];

export function gradeForTotal(total: number): { grade: string; gpa: number } {
  const row = GRADE_SCALE.find((r) => total >= r.min) ?? GRADE_SCALE[GRADE_SCALE.length - 1];
  return { grade: row.grade, gpa: row.gpa };
}
