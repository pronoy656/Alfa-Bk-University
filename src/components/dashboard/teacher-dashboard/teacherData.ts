// Shared canonical mock data + types for the teacher dashboard.
// Frontend-only demo data: every create/action surface in the teacher UI
// reads and writes these shapes in local component state.

export interface TeacherCourseInfo {
  code: string;
  title: string;
  section: string;
  credits: number;
  enrolled: number;
  room: string;
  department: string;
}

/** Courses this teacher teaches (matches TeacherCoursesList). */
export const TEACHER_COURSES: TeacherCourseInfo[] = [
  { code: "CSE-305", title: "Database Management Systems", section: "Section A", credits: 3, enrolled: 45, room: "Room 302", department: "CSE" },
  { code: "CSE-311", title: "Software Engineering", section: "Section B", credits: 3, enrolled: 38, room: "Room 204", department: "CSE" },
  { code: "CSE-315", title: "Computer Networks", section: "Section A", credits: 3, enrolled: 41, room: "Lab 3", department: "CSE" },
  { code: "CSE-201", title: "Data Structures", section: "Section C", credits: 4, enrolled: 52, room: "Auditorium B", department: "CSE" },
];

export const courseLabel = (c: TeacherCourseInfo) => `${c.title} (${c.code})`;
export const courseByCode = (code: string) =>
  TEACHER_COURSES.find((c) => c.code === code) ?? TEACHER_COURSES[0];

export const DEPARTMENTS = ["CSE", "EEE", "BBA", "ENG", "LAW"] as const;
export const NOTICE_CATEGORIES = ["Exam", "Academic", "Administrative", "Event"] as const;
export const AUDIENCES = [
  "All Students",
  "All Teachers",
  "All Users",
  "Specific Course",
  "Specific Department",
] as const;
export const WEEK_DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"] as const;

/* ---------------- Grade scheme ----------------
   Assignment /10 + Quiz /10 + Midterm /30 + Final /50 = /100 */
export const GRADE_SCHEME = [
  { key: "assignment", label: "Assignment", max: 10 },
  { key: "quiz", label: "Quiz", max: 10 },
  { key: "midterm", label: "Midterm", max: 30 },
  { key: "final", label: "Final", max: 50 },
] as const;
export type MarkKey = (typeof GRADE_SCHEME)[number]["key"];

export function gradeFor(total: number): { grade: string; gpa: number } {
  if (total >= 80) return { grade: "A+", gpa: 4.0 };
  if (total >= 75) return { grade: "A", gpa: 3.75 };
  if (total >= 70) return { grade: "A-", gpa: 3.5 };
  if (total >= 65) return { grade: "B+", gpa: 3.25 };
  if (total >= 60) return { grade: "B", gpa: 3.0 };
  if (total >= 55) return { grade: "B-", gpa: 2.75 };
  if (total >= 50) return { grade: "C+", gpa: 2.5 };
  if (total >= 45) return { grade: "C", gpa: 2.25 };
  if (total >= 40) return { grade: "D", gpa: 2.0 };
  return { grade: "F", gpa: 0.0 };
}

/* ---------------- Students ---------------- */
export interface StudentInfo {
  id: string;
  name: string;
  section: string;
}

export const STUDENTS: StudentInfo[] = [
  { id: "STU-2024-0451", name: "Shahriar Kabir", section: "Section A" },
  { id: "STU-2024-0452", name: "Tania Ahmed", section: "Section A" },
  { id: "STU-2024-0453", name: "Marko Petrovic", section: "Section A" },
  { id: "STU-2024-0454", name: "Elena Ivanova", section: "Section A" },
  { id: "STU-2024-0455", name: "Nikola Jovanovic", section: "Section A" },
  { id: "STU-2024-0456", name: "Sara Milic", section: "Section A" },
  { id: "STU-2024-0457", name: "Nusrat Jahan", section: "Section A" },
  { id: "STU-2024-0458", name: "Arif Chowdhury", section: "Section A" },
];

/* ---------------- Assignments & submissions ---------------- */
export type AssignmentStatus = "Draft" | "Active" | "Closed";

export interface TeacherAssignmentLocal {
  id: string;
  title: string;
  course: string;
  courseCode: string;
  section: string;
  dueDate: string;
  totalMarks: number;
  submittedCount: number;
  totalStudents: number;
  status: AssignmentStatus;
  allowedFormats: string[];
  instructions: string;
  allowLate: boolean;
  attachmentName?: string;
}

export type SubmissionStatus = "Submitted" | "Graded";

export interface Submission {
  id: string;
  assignmentId: string;
  studentName: string;
  studentId: string;
  submittedAt: string;
  fileName: string;
  comments: string;
  late: boolean;
  status: SubmissionStatus;
  grade?: number;
  feedback?: string;
}

export const INITIAL_ASSIGNMENTS: TeacherAssignmentLocal[] = [
  {
    id: "asg-1",
    title: "Assignment 04: Normalization and BCNF Decomposition",
    course: "Database Management Systems",
    courseCode: "CSE-305",
    section: "Section A",
    dueDate: "Oct 25, 2026",
    totalMarks: 20,
    submittedCount: 41,
    totalStudents: 45,
    status: "Active",
    allowedFormats: [".PDF", ".ZIP"],
    instructions:
      "Please solve the 5 normalization problems attached. Your solution must include functional dependency step tracing, minimal keys proof, and step-by-step 3NF synthesis.",
    allowLate: true,
    attachmentName: "assignment-04-problems.pdf",
  },
  {
    id: "asg-2",
    title: "Assignment 03: UML Class Diagram & Architecture Specs",
    course: "Software Engineering",
    courseCode: "CSE-311",
    section: "Section B",
    dueDate: "Oct 18, 2026",
    totalMarks: 25,
    submittedCount: 35,
    totalStudents: 38,
    status: "Closed",
    allowedFormats: [".PDF"],
    instructions:
      "Develop high-fidelity class and sequence diagrams for the university library automated cataloging subsystem.",
    allowLate: false,
    attachmentName: "library-case-study.pdf",
  },
  {
    id: "asg-3",
    title: "Programming Task: Red-Black Tree Balancing Implementation",
    course: "Data Structures",
    courseCode: "CSE-201",
    section: "Section C",
    dueDate: "Nov 02, 2026",
    totalMarks: 30,
    submittedCount: 20,
    totalStudents: 52,
    status: "Active",
    allowedFormats: [".ZIP", ".TAR.GZ"],
    instructions: "Implement left-rotate, right-rotate and node color recoloring rules in C++ or Java.",
    allowLate: true,
  },
  {
    id: "asg-4",
    title: "Assignment 05: TCP Congestion Control Analysis",
    course: "Computer Networks",
    courseCode: "CSE-315",
    section: "Section A",
    dueDate: "Nov 10, 2026",
    totalMarks: 20,
    submittedCount: 0,
    totalStudents: 41,
    status: "Draft",
    allowedFormats: [".PDF"],
    instructions: "Capture a TCP flow in Wireshark and explain slow start, congestion avoidance and fast retransmit phases.",
    allowLate: false,
  },
];

export const INITIAL_SUBMISSIONS: Submission[] = [
  { id: "sub-1", assignmentId: "asg-1", studentName: "Shahriar Kabir", studentId: "STU-2024-0451", submittedAt: "Oct 24, 2026, 09:42 PM", fileName: "shahriar-kabir-bcnf-solution.pdf", comments: "Included minimal key proof for Q3 as discussed in class.", late: false, status: "Submitted" },
  { id: "sub-2", assignmentId: "asg-1", studentName: "Tania Ahmed", studentId: "STU-2024-0452", submittedAt: "Oct 24, 2026, 06:15 PM", fileName: "tania-ahmed-assignment04.pdf", comments: "", late: false, status: "Graded", grade: 18, feedback: "Excellent FD tracing. Minor slip in the BCNF lossless-join check." },
  { id: "sub-3", assignmentId: "asg-1", studentName: "Marko Petrovic", studentId: "STU-2024-0453", submittedAt: "Oct 26, 2026, 01:20 AM", fileName: "marko-petrovic-normalization.zip", comments: "Sorry for the delay, lab PC was unavailable.", late: true, status: "Submitted" },
  { id: "sub-4", assignmentId: "asg-1", studentName: "Elena Ivanova", studentId: "STU-2024-0454", submittedAt: "Oct 23, 2026, 04:05 PM", fileName: "elena-ivanova-3nf-synthesis.pdf", comments: "Q5 solved with two alternative decompositions.", late: false, status: "Graded", grade: 17, feedback: "Strong work. Justify dependency preservation explicitly next time." },
  { id: "sub-5", assignmentId: "asg-1", studentName: "Nikola Jovanovic", studentId: "STU-2024-0455", submittedAt: "Oct 25, 2026, 10:31 PM", fileName: "nikola-jovanovic-assignment04.pdf", comments: "", late: false, status: "Submitted" },
  { id: "sub-6", assignmentId: "asg-1", studentName: "Sara Milic", studentId: "STU-2024-0456", submittedAt: "Oct 25, 2026, 08:12 PM", fileName: "sara-milic-bcnf.pdf", comments: "Handwritten scans merged into one PDF.", late: false, status: "Submitted" },
  { id: "sub-7", assignmentId: "asg-2", studentName: "Shahriar Kabir", studentId: "STU-2024-0451", submittedAt: "Oct 17, 2026, 07:48 PM", fileName: "shahriar-kabir-uml-diagrams.pdf", comments: "Sequence diagram covers the reservation flow.", late: false, status: "Graded", grade: 22, feedback: "Clean class diagram. Add multiplicity on the Loan association." },
  { id: "sub-8", assignmentId: "asg-2", studentName: "Nusrat Jahan", studentId: "STU-2024-0457", submittedAt: "Oct 18, 2026, 09:03 PM", fileName: "nusrat-jahan-architecture-specs.pdf", comments: "", late: false, status: "Submitted" },
  { id: "sub-9", assignmentId: "asg-2", studentName: "Arif Chowdhury", studentId: "STU-2024-0458", submittedAt: "Oct 19, 2026, 12:44 AM", fileName: "arif-chowdhury-uml.pdf", comments: "Submitted after deadline due to illness.", late: true, status: "Submitted" },
  { id: "sub-10", assignmentId: "asg-3", studentName: "Shahriar Kabir", studentId: "STU-2024-0451", submittedAt: "Oct 30, 2026, 11:26 PM", fileName: "shahriar-kabir-red-black-tree.zip", comments: "Implemented in C++ with unit tests in /tests.", late: false, status: "Submitted" },
  { id: "sub-11", assignmentId: "asg-3", studentName: "Tania Ahmed", studentId: "STU-2024-0452", submittedAt: "Oct 29, 2026, 05:37 PM", fileName: "tania-ahmed-rbtree.zip", comments: "", late: false, status: "Graded", grade: 27, feedback: "All rotations correct. Deletion cases handled well." },
  { id: "sub-12", assignmentId: "asg-3", studentName: "Elena Ivanova", studentId: "STU-2024-0454", submittedAt: "Nov 01, 2026, 02:18 PM", fileName: "elena-ivanova-rbtree.tar.gz", comments: "Java implementation, README included.", late: false, status: "Submitted" },
];

/* ---------------- Quizzes & questions ---------------- */
export type QuizStatus = "Draft" | "Scheduled" | "Live" | "Completed";
export type QuestionType = "MCQ" | "True/False" | "Short Answer";

export interface QuizQuestion {
  id: string;
  type: QuestionType;
  text: string;
  marks: number;
  /** MCQ only: exactly 4 options. */
  options?: string[];
  /** MCQ: index into options. True/False: "True" | "False". */
  correctAnswer?: string;
  /** Short Answer only: expected answer / marking rubric. */
  expectedAnswer?: string;
}

export interface TeacherQuizLocal {
  id: string;
  title: string;
  course: string;
  courseCode: string;
  section: string;
  date: string;
  duration: string;
  submissions: string;
  status: QuizStatus;
  instructions: string;
  questions: QuizQuestion[];
}

export const INITIAL_QUIZZES: TeacherQuizLocal[] = [
  {
    id: "q-1",
    title: "Quiz 01: Relational Algebra & SQL Basics",
    course: "Database Management Systems",
    courseCode: "CSE-305",
    section: "Section A",
    date: "Oct 18, 2026",
    duration: "30 mins",
    submissions: "42/45",
    status: "Completed",
    instructions:
      "Answer all questions. No negative marking. You will have 30 minutes once you start; the quiz auto-submits when the timer ends. Keep a stable internet connection.",
    questions: [
      { id: "q1-1", type: "MCQ", text: "Which relational algebra operation returns rows that appear in both relations?", marks: 2, options: ["Union", "Intersection", "Difference", "Cartesian product"], correctAnswer: "1" },
      { id: "q1-2", type: "MCQ", text: "In SQL, which clause filters groups after aggregation?", marks: 2, options: ["WHERE", "ORDER BY", "HAVING", "LIMIT"], correctAnswer: "2" },
      { id: "q1-3", type: "True/False", text: "A primary key column can contain NULL values.", marks: 1, correctAnswer: "False" },
      { id: "q1-4", type: "Short Answer", text: "Explain the difference between a candidate key and a super key with one example.", marks: 5, expectedAnswer: "Super key: any attribute set that uniquely identifies a tuple. Candidate key: a minimal super key (no proper subset is a super key). Example from Student(id, email, name): {id, name} is a super key, {id} and {email} are candidate keys. Award full marks only if minimality is mentioned." },
    ],
  },
  {
    id: "q-2",
    title: "Quiz 02: Object-Oriented Modeling",
    course: "Software Engineering",
    courseCode: "CSE-311",
    section: "Section B",
    date: "Oct 22, 2026",
    duration: "45 mins",
    submissions: "Upcoming",
    status: "Draft",
    instructions:
      "Closed book. Diagram-based questions accept a short textual description of classes, attributes and relationships.",
    questions: [
      { id: "q2-1", type: "MCQ", text: "Which UML relationship represents a 'part-of' link where the part cannot exist without the whole?", marks: 2, options: ["Association", "Aggregation", "Composition", "Dependency"], correctAnswer: "2" },
      { id: "q2-2", type: "Short Answer", text: "Name two SOLID principles and give a one-line justification for each.", marks: 4, expectedAnswer: "Any two of SRP, OCP, LSP, ISP, DIP with a correct one-line justification each (2 marks per principle)." },
    ],
  },
  {
    id: "q-3",
    title: "Quiz 02: Binary Search Trees & AVL Balancing",
    course: "Data Structures",
    courseCode: "CSE-201",
    section: "Section C",
    date: "Oct 29, 2026",
    duration: "40 mins",
    submissions: "Upcoming",
    status: "Scheduled",
    instructions:
      "Answer all questions. Rough work is allowed on paper; only the final answers are graded. No negative marking.",
    questions: [
      { id: "q3-1", type: "MCQ", text: "What is the worst-case height of an AVL tree with n nodes?", marks: 2, options: ["O(n)", "O(log n)", "O(n log n)", "O(1)"], correctAnswer: "1" },
      { id: "q3-2", type: "True/False", text: "An inorder traversal of a BST always produces keys in sorted order.", marks: 1, correctAnswer: "True" },
      { id: "q3-3", type: "MCQ", text: "Inserting 30, 20, 10 into an AVL tree triggers which rotation?", marks: 2, options: ["Left rotation", "Right rotation", "Left-right rotation", "Right-left rotation"], correctAnswer: "1" },
    ],
  },
  {
    id: "q-4",
    title: "Quiz 01: OSI Model & TCP/IP Layers",
    course: "Computer Networks",
    courseCode: "CSE-315",
    section: "Section A",
    date: "Oct 27, 2026",
    duration: "20 mins",
    submissions: "18/41",
    status: "Live",
    instructions:
      "The quiz is live for Section A. Answer all questions within 20 minutes; late joins get the remaining time only.",
    questions: [
      { id: "q4-1", type: "MCQ", text: "At which OSI layer does a router primarily operate?", marks: 2, options: ["Data Link", "Network", "Transport", "Session"], correctAnswer: "1" },
      { id: "q4-2", type: "True/False", text: "UDP guarantees in-order delivery of datagrams.", marks: 1, correctAnswer: "False" },
    ],
  },
];

/* ---------------- Lectures & materials ---------------- */
export type PublishState = "Published" | "Draft";

export interface LectureLocal {
  id: string;
  title: string;
  description: string;
  duration: string;
  type: string;
  status: PublishState;
  fileName?: string;
  videoUrl?: string;
}

export interface LectureModuleLocal {
  id: string;
  title: string;
  lectures: LectureLocal[];
}

export const INITIAL_MODULES: LectureModuleLocal[] = [
  {
    id: "mod-1",
    title: "Module 01: Introduction to Relational Databases",
    lectures: [
      { id: "lec-1-1", title: "Lecture 1.1: What is a Database?", description: "Why files fail at scale, DBMS roles, and the three-level architecture.", duration: "45 mins", type: "Video + PPT", status: "Published", fileName: "lec-1-1-intro.mp4" },
      { id: "lec-1-2", title: "Lecture 1.2: Relational Model Concepts", description: "Relations, tuples, attributes, keys and integrity constraints with examples.", duration: "40 mins", type: "PDF Notes", status: "Published", fileName: "lec-1-2-relational-model.pdf" },
      { id: "lec-1-3", title: "Lecture 1.3: Introduction to SQL Queries", description: "SELECT, WHERE, JOIN basics and writing your first multi-table query.", duration: "35 mins", type: "Video Only", status: "Draft", fileName: "lec-1-3-sql-intro.mp4" },
    ],
  },
  {
    id: "mod-2",
    title: "Module 02: Advanced SQL & Schema Design",
    lectures: [
      { id: "lec-2-1", title: "Lecture 2.1: Complex Joins and Aggregations", description: "Self joins, GROUP BY / HAVING patterns and common aggregation pitfalls.", duration: "50 mins", type: "Video + Code", status: "Published", fileName: "lec-2-1-joins.mp4" },
      { id: "lec-2-2", title: "Lecture 2.2: Subqueries and CTEs", description: "Correlated subqueries, EXISTS, and readable queries with WITH clauses.", duration: "45 mins", type: "Video + Practice", status: "Published", fileName: "lec-2-2-subqueries.mp4" },
      { id: "lec-2-3", title: "Lecture 2.3: Indexing and Query Performance", description: "B+ tree indexes, when indexes hurt, and reading an EXPLAIN plan.", duration: "40 mins", type: "PDF Notes", status: "Draft", fileName: "lec-2-3-indexing.pdf" },
      { id: "lec-2-4", title: "Lecture 2.4: Normalization (1NF, 2NF, 3NF)", description: "Functional dependencies and step-by-step decomposition to 3NF and BCNF.", duration: "55 mins", type: "Video + Slides", status: "Published", fileName: "lec-2-4-normalization.mp4" },
    ],
  },
];

export type MaterialCategory = "Slides" | "Notes" | "Lab Sheet" | "Reference" | "Past Paper";

export interface CourseMaterial {
  id: string;
  title: string;
  category: MaterialCategory;
  fileName: string;
  fileType: string;
  size: string;
  uploadedAt: string;
}

export const INITIAL_MATERIALS: CourseMaterial[] = [
  { id: "mat-1", title: "Week 01 Slides: Relational Model", category: "Slides", fileName: "week01-relational-model.pptx", fileType: "PPTX", size: "4.2 MB", uploadedAt: "Sep 28, 2026" },
  { id: "mat-2", title: "SQL Cheat Sheet (SELECT to JOIN)", category: "Notes", fileName: "sql-cheat-sheet.pdf", fileType: "PDF", size: "820 KB", uploadedAt: "Oct 02, 2026" },
  { id: "mat-3", title: "Lab 03 Worksheet: Aggregations", category: "Lab Sheet", fileName: "lab03-aggregations.docx", fileType: "DOCX", size: "310 KB", uploadedAt: "Oct 06, 2026" },
  { id: "mat-4", title: "Midterm Past Paper — Fall 2025", category: "Past Paper", fileName: "cse305-midterm-fall2025.pdf", fileType: "PDF", size: "1.1 MB", uploadedAt: "Oct 09, 2026" },
];

/* ---------------- Gradebook rows ---------------- */
export interface GradeRow {
  studentId: string;
  name: string;
  marks: Record<MarkKey, number>;
}

const row = (s: StudentInfo, assignment: number, quiz: number, midterm: number, final: number): GradeRow => ({
  studentId: s.id,
  name: s.name,
  marks: { assignment, quiz, midterm, final },
});

export const INITIAL_GRADES: Record<string, GradeRow[]> = {
  "CSE-305": [
    row(STUDENTS[0], 8, 8, 24, 42),
    row(STUDENTS[1], 9, 9, 27, 45),
    row(STUDENTS[2], 6, 6, 20, 35),
    row(STUDENTS[3], 8, 7, 23, 40),
    row(STUDENTS[4], 5, 5, 16, 29),
    row(STUDENTS[5], 7, 8, 21, 37),
    row(STUDENTS[6], 9, 8, 25, 43),
    row(STUDENTS[7], 4, 4, 13, 24),
  ],
  "CSE-311": [
    row(STUDENTS[0], 9, 8, 25, 41),
    row(STUDENTS[1], 8, 9, 26, 44),
    row(STUDENTS[2], 7, 6, 19, 33),
    row(STUDENTS[3], 8, 8, 22, 39),
    row(STUDENTS[4], 6, 5, 17, 30),
    row(STUDENTS[5], 7, 7, 20, 36),
  ],
  "CSE-315": [
    row(STUDENTS[0], 7, 8, 22, 40),
    row(STUDENTS[1], 9, 9, 28, 46),
    row(STUDENTS[2], 5, 6, 18, 31),
    row(STUDENTS[3], 8, 7, 24, 41),
    row(STUDENTS[4], 4, 5, 14, 26),
    row(STUDENTS[5], 6, 7, 20, 35),
  ],
  "CSE-201": [
    row(STUDENTS[0], 9, 9, 26, 44),
    row(STUDENTS[1], 8, 8, 24, 42),
    row(STUDENTS[2], 6, 7, 21, 36),
    row(STUDENTS[3], 7, 8, 23, 39),
    row(STUDENTS[4], 5, 4, 15, 27),
    row(STUDENTS[5], 8, 7, 22, 38),
  ],
};
