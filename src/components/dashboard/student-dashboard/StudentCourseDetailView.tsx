"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  User,
  Clock,
  Calendar,
  FileText,
  PlayCircle,
  Download,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  MessageSquare,
  Bell,
  Award,
  Upload,
  X,
  ChevronRight,
  ChevronLeft,
  Send,
  ThumbsUp,
  FileCode,
  ShieldCheck,
  Check,
  Timer,
  MapPin,
} from "lucide-react";
import {
  catalogCourses,
  studentAssignments,
  GRADE_SCHEME,
  type StudentAssignment,
} from "./studentMockData";
import {
  AssignmentDetailModal,
  AssignmentSubmitModal,
  AssignmentFeedbackModal,
} from "./AssignmentModals";

interface StudentCourseDetailViewProps {
  courseId: string;
  initialTab?: string;
}

type CourseTab =
  | "Overview" | "Lectures" | "Materials" | "Assignments"
  | "Quizzes" | "Exams" | "Discussion" | "Announcements";

export default function StudentCourseDetailView({ courseId, initialTab }: StudentCourseDetailViewProps) {
  const validTabs: CourseTab[] = [
    "Overview", "Lectures", "Materials", "Assignments",
    "Quizzes", "Exams", "Discussion", "Announcements",
  ];
  const [activeTab, setActiveTab] = useState<CourseTab>(
    validTabs.includes(initialTab as CourseTab) ? (initialTab as CourseTab) : "Overview"
  );

  // Course Details (canonical catalog record for this course id)
  const catalogCourse =
    catalogCourses.find((c) => c.id === courseId.toLowerCase()) ?? catalogCourses[0];
  const courseData = {
    id: catalogCourse.id,
    code: catalogCourse.code,
    title: catalogCourse.title,
    department: catalogCourse.department,
    credits: catalogCourse.credits,
    semester: catalogCourse.semester,
    section: catalogCourse.section,
    room: catalogCourse.room,
    status: catalogCourse.status,
    instructor: catalogCourse.instructor,
    instructorRole: `Faculty, Dept. of ${catalogCourse.department}`,
    instructorEmail: `${catalogCourse.instructor.replace(/^(Dr\.|Prof\. Dr\.|Doc\. Dr\.|Ms\.|Engr\.|Adv\.)\s*/, "").split(" ").pop()?.toLowerCase()}@alfa.edu.rs`,
    officeHours: catalogCourse.officeHours ?? "Sun & Tue 11:00 AM - 01:00 PM (Faculty Office)",
    schedule: `${catalogCourse.schedule} · ${catalogCourse.room}`,
    progress: catalogCourse.progress ?? 0,
    description: catalogCourse.description,
    learningOutcomes: catalogCourse.learningOutcomes ?? [
      "Understand the core concepts and methods of this course.",
      "Apply course techniques to practical problems and projects.",
      "Evaluate solutions critically and communicate findings clearly.",
    ],
  };

  // 1. ASSIGNMENTS STATE & MODALS (shared mock, same titles as teacher side)
  const [assignments, setAssignments] = useState<StudentAssignment[]>(
    studentAssignments.filter((a) => a.courseCode === courseData.code)
  );
  const [detailAssignment, setDetailAssignment] = useState<StudentAssignment | null>(null);
  const [submitModalAssignment, setSubmitModalAssignment] = useState<StudentAssignment | null>(null);
  const [feedbackAssignment, setFeedbackAssignment] = useState<StudentAssignment | null>(null);
  const [assignmentNotice, setAssignmentNotice] = useState<string | null>(null);

  const handleSubmittedAssignment = (
    a: StudentAssignment, file: string | null, text: string, comments: string
  ) => {
    setAssignments((prev) =>
      prev.map((x) =>
        x.id === a.id
          ? { ...x, status: "submitted" as const, statusLabel: "Submitted · Evaluation Pending",
              submittedFile: file ?? x.submittedFile, submittedText: text || x.submittedText,
              studentComments: comments }
          : x
      )
    );
    setSubmitModalAssignment(null);
    setDetailAssignment(null);
    setAssignmentNotice(`"${a.title}" submitted successfully.`);
  };

  // 2. QUIZ ENGINE STATE (instructions -> answering -> result)
  type QuizStage = "list" | "instructions" | "answering" | "result";
  const [quizStage, setQuizStage] = useState<QuizStage>("list");
  const [currentQuizId, setCurrentQuizId] = useState<string | null>(null);
  const [quizTimerSeconds, setQuizTimerSeconds] = useState(15 * 60); // 15 mins
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [shortAnswers, setShortAnswers] = useState<Record<number, string>>({});
  const [quizScore, setQuizScore] = useState<number | null>(null);

  interface QuizQuestion {
    id: number;
    type: "MCQ" | "True/False" | "Short Answer";
    question: string;
    options?: string[];
    correct?: number;
    acceptedKeywords?: string[];
  }

  const quizQuestions: QuizQuestion[] = [
    { id: 1, type: "MCQ", question: "Which normal form deals with removing transitive functional dependencies?",
      options: ["First Normal Form (1NF)", "Second Normal Form (2NF)", "Third Normal Form (3NF)", "Boyce-Codd Normal Form (BCNF)"], correct: 2 },
    { id: 2, type: "MCQ", question: "In relational algebra, which operator is represented by the Greek letter Sigma (σ)?",
      options: ["Projection", "Selection", "Cartesian Product", "Join"], correct: 1 },
    { id: 3, type: "True/False", question: "In ACID properties, 'I' stands for Isolation, meaning concurrent transactions must not interfere with each other.",
      options: ["True", "False"], correct: 0 },
    { id: 4, type: "MCQ", question: "Which of the following index types is most efficient for range queries (e.g. BETWEEN 20 AND 50)?",
      options: ["Hash Index", "B+ Tree Index", "Bitmap Index", "Dense Cluster Index"], correct: 1 },
    { id: 5, type: "MCQ", question: "A relation is in BCNF if for every functional dependency X -> Y, X is a:",
      options: ["Foreign Key", "Candidate Key / Super Key", "Composite Attribute", "Primary Key only"], correct: 1 },
    { id: 6, type: "MCQ", question: "Which SQL clause is used to filter records after aggregate grouping with GROUP BY?",
      options: ["WHERE", "ORDER BY", "HAVING", "LIMIT"], correct: 2 },
    { id: 7, type: "True/False", question: "BCNF decomposition always preserves all functional dependencies of the original relation.",
      options: ["True", "False"], correct: 1 },
    { id: 8, type: "MCQ", question: "In two-phase locking protocol (2PL), once a transaction releases a lock, it can:",
      options: ["Acquire new shared locks only", "Acquire exclusive locks only", "Not acquire any further locks", "Restart immediately"], correct: 2 },
    { id: 9, type: "Short Answer", question: "Name the recovery technique that periodically forces all dirty buffer pages to disk (one or two words).",
      acceptedKeywords: ["checkpoint"] },
    { id: 10, type: "MCQ", question: "Which join operation returns all matched tuples plus unmatched tuples from both tables?",
      options: ["Left Outer Join", "Right Outer Join", "Full Outer Join", "Natural Inner Join"], correct: 2 },
  ];

  const isAnswerCorrect = (q: QuizQuestion, idx: number) => {
    if (q.type === "Short Answer") {
      const text = (shortAnswers[idx] || "").toLowerCase();
      return (q.acceptedKeywords ?? []).some((k) => text.includes(k));
    }
    return selectedAnswers[idx] === q.correct;
  };

  // Refs mirror the latest answers so the timer can auto-submit with fresh values.
  const answersRef = useRef({ selected: selectedAnswers, short: shortAnswers });
  useEffect(() => {
    answersRef.current = { selected: selectedAnswers, short: shortAnswers };
  }, [selectedAnswers, shortAnswers]);

  const handleSubmitQuiz = () => {
    const { selected, short } = answersRef.current;
    const score = quizQuestions.filter((q, idx) =>
      q.type === "Short Answer"
        ? (q.acceptedKeywords ?? []).some((k) => (short[idx] || "").toLowerCase().includes(k))
        : selected[idx] === q.correct
    ).length;
    setQuizScore(score);
    setQuizStage("result");
  };
  const submitQuizRef = useRef(handleSubmitQuiz);
  useEffect(() => {
    submitQuizRef.current = handleSubmitQuiz;
  });

  // Timer Effect (only while answering); auto-submits at zero.
  useEffect(() => {
    if (quizStage !== "answering") return;
    let remaining = 15 * 60;
    const interval = setInterval(() => {
      remaining -= 1;
      setQuizTimerSeconds(Math.max(0, remaining));
      if (remaining <= 0) {
        clearInterval(interval);
        submitQuizRef.current();
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [quizStage]);

  const handleOpenQuizInstructions = (qId: string) => {
    setCurrentQuizId(qId);
    setQuizStage("instructions");
  };

  const handleStartQuiz = () => {
    setQuizStage("answering");
    setQuizTimerSeconds(15 * 60);
    setCurrentQuestionIdx(0);
    setSelectedAnswers({});
    setShortAnswers({});
    setQuizScore(null);
  };

  const handleSelectOption = (optionIdx: number) => {
    setSelectedAnswers((prev) => ({ ...prev, [currentQuestionIdx]: optionIdx }));
  };

  const formatTimer = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  // 3. DISCUSSION FORUM STATE
  const [discussionThreads, setDiscussionThreads] = useState([
    {
      id: "th-1",
      author: "Shahriar Kabir",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80",
      time: "2 hours ago",
      question: "How do we identify redundant functional dependencies when computing the canonical cover in Assignment 4?",
      upvotes: 6,
      answers: [
        {
          id: "ans-1",
          author: "Dr. Rahman",
          isInstructor: true,
          time: "1 hour ago",
          text: "Shahriar, test each dependency X -> A by removing it from F. Then compute the attribute closure of X with respect to the remaining dependencies F'. If A is still in X+, then X -> A is redundant and can be pruned.",
        },
      ],
    },
    {
      id: "th-2",
      author: "Tania Ahmed",
      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80",
      time: "Yesterday",
      question: "Will the Quiz 2 test B+ Tree deletion re-balancing cases?",
      upvotes: 4,
      answers: [
        {
          id: "ans-2",
          author: "Dr. Rahman",
          isInstructor: true,
          time: "Yesterday",
          text: "Focus primarily on B+ Tree insertion splits and node capacity bounds. Deletion merges will only be tested conceptually.",
        },
      ],
    },
  ]);

  const [newQuestionText, setNewQuestionText] = useState("");

  const handlePostQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuestionText.trim()) return;

    const newThread = {
      id: `th-${Date.now()}`,
      author: "Shahriar Kabir",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80",
      time: "Just now",
      question: newQuestionText.trim(),
      upvotes: 0,
      answers: [],
    };

    setDiscussionThreads([newThread, ...discussionThreads]);
    setNewQuestionText("");
  };

  const tabs = [
    "Overview",
    "Lectures",
    "Materials",
    "Assignments",
    "Quizzes",
    "Exams",
    "Discussion",
    "Announcements",
  ] as const;

  return (
    <div className="w-full space-y-6">
      {/* 1. Header with Breadcrumb */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard/student/courses"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 transition shadow-2xs"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>My Courses</span>
          </Link>
          <span className="text-xs text-slate-400">/</span>
          <span className="text-xs font-bold text-slate-800">{courseData.code}</span>
        </div>

        <span className="rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/70 px-3.5 py-1 text-xs font-bold self-start sm:self-auto">
          Active Fall 2026 Term
        </span>
      </div>

      {/* 2. Course Hero Banner */}
      <div className="rounded-3xl bg-[#0B1E36] p-6 sm:p-8 text-white shadow-xs relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="px-3 py-1 rounded-full bg-[#C69234] text-white font-bold text-[11px] shadow-2xs">
                {courseData.code} · {courseData.credits} Credits
              </span>
              <span className="text-slate-300 font-medium">
                {courseData.schedule}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-white/10 text-slate-200 font-semibold text-[11px]">
                {courseData.department} · {courseData.section} · {courseData.semester} · {courseData.status}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mt-1">
              {courseData.title}
            </h1>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
              {courseData.description}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300 pt-2 font-medium">
              <span className="flex items-center gap-1.5">
                <User className="w-4 h-4 text-[#C69234]" />
                Instructor: <strong className="text-white">{courseData.instructor}</strong>
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#C69234]" />
                Office Hours: {courseData.officeHours}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#C69234]" />
                {courseData.room}
              </span>
            </div>
          </div>

          {/* Syllabus Progress Card */}
          <div className="rounded-2xl bg-white/10 p-5 backdrop-blur-xs border border-white/10 shrink-0 w-full md:w-64 space-y-2">
            <div className="flex items-center justify-between text-xs font-medium text-slate-300">
              <span>Syllabus Covered</span>
              <span className="text-lg font-bold text-white">{courseData.progress}%</span>
            </div>
            <div className="w-full bg-white/20 h-2.5 rounded-full overflow-hidden">
              <div
                className="bg-[#C69234] h-full rounded-full transition-all duration-500"
                style={{ width: `${courseData.progress}%` }}
              />
            </div>
            <span className="text-[11px] text-slate-400 block pt-1">
              12 of 18 Lectures Completed
            </span>
          </div>
        </div>
      </div>

      {/* 3. Secondary 8-Tabs Navigation Bar (Matching User Audio) */}
      <div className="border-b border-slate-200 bg-white rounded-2xl px-4 shadow-2xs">
        <div className="flex items-center gap-2 sm:gap-6 overflow-x-auto scrollbar-none py-2 text-xs sm:text-sm font-semibold">
          {tabs.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  setActiveTab(tab);
                  setQuizStage("list");
                }}
                className={`py-2.5 px-3 rounded-xl whitespace-nowrap transition cursor-pointer ${
                  isActive
                    ? "bg-[#0B1E36] text-white shadow-2xs font-bold"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                }`}
              >
                {tab}
                {tab === "Assignments" && (
                  <span className="ml-1.5 px-1.5 py-0.5 rounded-full text-[10px] bg-[#C69234] text-white">
                    1
                  </span>
                )}
                {tab === "Quizzes" && (
                  <span className="ml-1.5 px-1.5 py-0.5 rounded-full text-[10px] bg-blue-500 text-white">
                    1
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. TAB CONTENTS */}

      {/* ==================== TAB 1: OVERVIEW ==================== */}
      {activeTab === "Overview" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-6">
              {/* Learning Outcomes */}
              <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-2xs space-y-4">
                <h3 className="text-base font-bold text-slate-900">
                  Course Learning Outcomes & Objectives
                </h3>
                <div className="space-y-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {courseData.learningOutcomes.map((outcome) => (
                    <div key={outcome} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{outcome}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Course Grading Breakdown (canonical scheme) */}
              <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-2xs space-y-4">
                <div>
                  <h3 className="text-base font-bold text-slate-900">Grading Breakdown</h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Assignment 10 + Quiz 10 + Midterm 30 + Final 50 = 100 marks
                  </p>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                  {GRADE_SCHEME.map(({ component, marks }) => (
                    <div key={component} className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                      <span className="text-xs text-slate-500 font-medium">{component}</span>
                      <p className="text-xl font-bold text-slate-900 mt-1">{marks} <span className="text-xs font-semibold text-slate-400">marks</span></p>
                    </div>
                  ))}
                </div>
                <div className="rounded-2xl border border-slate-100 bg-slate-50/60 p-4 space-y-1.5 text-xs text-slate-600">
                  <p className="font-bold text-slate-900">Your scores so far</p>
                  <p>Assignment: graded coursework is shown in the Assignments tab (feedback includes your score out of 10).</p>
                  <p>
                    Quiz: Quiz 01 — 9 / 10
                    {quizScore !== null
                      ? ` · Quiz 02 — ${quizScore} / ${quizQuestions.length}`
                      : " · Quiz 02 — not attempted yet (Quizzes tab)"}
                  </p>
                  <p>Midterm: 26 / 30 · Final: scheduled, see Exams tab.</p>
                </div>
              </div>
            </div>

            {/* Instructor & Quick Info */}
            <div className="space-y-6">
              <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xs space-y-4">
                <h3 className="text-sm font-bold text-slate-900">Faculty Instructor</h3>
                <div className="flex items-center gap-3">
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80"
                    alt={courseData.instructor}
                    className="w-12 h-12 rounded-2xl object-cover ring-2 ring-slate-100"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{courseData.instructor}</h4>
                    <span className="text-xs text-slate-500">{courseData.instructorRole}</span>
                  </div>
                </div>
                <div className="text-xs text-slate-600 space-y-2 pt-2 border-t border-slate-100">
                  <p><strong>Email:</strong> {courseData.instructorEmail}</p>
                  <p><strong>Office Hours:</strong> {courseData.officeHours}</p>
                </div>
                <Link
                  href="/dashboard/student/messages"
                  className="w-full mt-2 inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#0B1E36] hover:bg-[#162D4E] text-white text-xs font-bold transition"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Send Message to {courseData.instructor}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== TAB 2: LECTURES ==================== */}
      {activeTab === "Lectures" && (
        <div className="space-y-6">
          {/* Lecture Stream Player Mock */}
          <div className="rounded-3xl border border-slate-200/80 bg-slate-950 p-6 sm:p-8 text-white shadow-2xs overflow-hidden relative">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-4 border-b border-white/10">
              <div>
                <span className="text-[11px] font-bold text-[#D5A754] uppercase tracking-wider">
                  NOW STREAMING · SESSION 12
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-white mt-1">
                  Lecture 12: BCNF vs 3NF Decomposition & Minimal Covers
                </h3>
              </div>
              <button
                type="button"
                onClick={() => alert("Downloading lecture slides PDF")}
                className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-white transition flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Slides</span>
              </button>
            </div>

            <div className="my-6 aspect-video max-h-[380px] w-full bg-slate-900 rounded-2xl flex items-center justify-center relative border border-white/10 overflow-hidden">
              <PlayCircle className="w-16 h-16 text-[#C69234] hover:scale-110 transition cursor-pointer" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-slate-300 bg-black/60 backdrop-blur-xs p-3 rounded-xl">
                <span>00:00 / 48:20</span>
                <span>Instructor: Dr. Rahman · 1080p HD</span>
              </div>
            </div>
          </div>

          {/* Modules Accordion List */}
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-2xs space-y-4">
            <h3 className="text-base font-bold text-slate-900">Recorded Lecture Library</h3>
            <div className="space-y-3">
              {[
                { title: "Lecture 01: Introduction to DBMS Architecture", dur: "45 mins", date: "Sep 05", watched: true },
                { title: "Lecture 02: Relational Model & Keys", dur: "42 mins", date: "Sep 09", watched: true },
                { title: "Lecture 03: Entity Relationship (ER) Diagrams", dur: "50 mins", date: "Sep 12", watched: true },
                { title: "Lecture 04: Extended ER & Constraints", dur: "40 mins", date: "Sep 16", watched: true },
                { title: "Lecture 05: Relational Algebra Operations", dur: "48 mins", date: "Sep 20", watched: true },
                { title: "Lecture 06: Basic SQL & DDL Operations", dur: "45 mins", date: "Sep 25", watched: true },
                { title: "Lecture 07: Complex Joins, Subqueries & Aggregates", dur: "52 mins", date: "Sep 30", watched: true },
                { title: "Lecture 08: Views, Triggers and Stored Procedures", dur: "46 mins", date: "Oct 03", watched: true },
                { title: "Lecture 09: Functional Dependencies & Closure", dur: "44 mins", date: "Oct 07", watched: true },
                { title: "Lecture 10: First, Second and Third Normal Forms", dur: "55 mins", date: "Oct 10", watched: true },
                { title: "Lecture 11: Boyce-Codd Normal Form (BCNF)", dur: "47 mins", date: "Oct 14", watched: true },
                { title: "Lecture 12: BCNF vs 3NF Decomposition & Minimal Covers", dur: "48 mins", date: "Oct 17", watched: false },
              ].map((lec, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 flex items-center justify-between gap-4 transition"
                >
                  <div className="flex items-center gap-3">
                    <PlayCircle className="w-5 h-5 text-slate-600 shrink-0" />
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900">{lec.title}</h4>
                      <span className="text-[11px] text-slate-400">{lec.dur} · Streamed on {lec.date}</span>
                    </div>
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${lec.watched ? "bg-emerald-50 text-emerald-700" : "bg-blue-50 text-blue-700"}`}>
                    {lec.watched ? "Completed" : "Watch Now"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ==================== TAB 3: MATERIALS ==================== */}
      {activeTab === "Materials" && (
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900">Reference Materials & Lecture Notes</h3>
              <p className="text-xs text-slate-500">Download syllabus notes, slides decks, and SQL templates</p>
            </div>
            <button
              type="button"
              onClick={() => alert("Downloading all semester materials in a single ZIP...")}
              className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 transition"
            >
              Download All (.ZIP)
            </button>
          </div>

          <div className="space-y-3 pt-2">
            {[
              { name: "Silberschatz - Database System Concepts (7th Edition).pdf", size: "32.4 MB", type: "Textbook PDF", date: "Sep 01" },
              { name: "Module 01: Relational Model Foundations Slides Deck.pptx", size: "8.6 MB", type: "Slides PPTX", date: "Sep 10" },
              { name: "University DB Sample Schema Dump & Data Seeder.sql", size: "1.2 MB", type: "SQL Script", date: "Sep 22" },
              { name: "Module 02: Advanced SQL Query Patterns Cheatsheet.pdf", size: "4.1 MB", type: "PDF Notes", date: "Sep 28" },
              { name: "Module 03: Normalization Step-by-Step Proof Guide.pdf", size: "5.8 MB", type: "PDF Notes", date: "Oct 12" },
            ].map((mat, i) => (
              <div
                key={i}
                className="p-4 rounded-2xl border border-slate-100 bg-slate-50/50 hover:bg-slate-100/70 flex items-center justify-between gap-4 transition"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5 text-[#C69234]" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900 truncate">{mat.name}</h4>
                    <span className="text-[11px] text-slate-400">{mat.type} · {mat.size} · Uploaded {mat.date}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => alert(`Downloading: ${mat.name}`)}
                  className="p-2.5 rounded-xl border border-slate-200 hover:bg-white text-slate-700 transition cursor-pointer shrink-0"
                  title="Download File"
                >
                  <Download className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================== TAB 4: ASSIGNMENTS ==================== */}
      {activeTab === "Assignments" && (
        <div className="space-y-6">
          <div>
            <h3 className="text-base font-bold text-slate-900">Coursework Assignments</h3>
            <p className="text-xs text-slate-500">
              Track deadlines, submit deliverables, and review evaluations · Assignment component
              is worth 10 of 100 course marks
            </p>
          </div>

          {assignmentNotice && (
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <p className="text-xs font-semibold">{assignmentNotice}</p>
            </div>
          )}

          <div className="space-y-4">
            {assignments.map((asg) => (
              <div key={asg.id}
                className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs hover:border-slate-300 transition flex flex-col md:flex-row md:items-center justify-between gap-5">
                <div className="space-y-2 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold text-[#C69234]">{asg.totalMarks} Marks</span>
                    <span className="text-slate-300">·</span>
                    <span className="text-xs text-slate-400">{asg.submissionType}</span>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                      asg.status === "graded"
                        ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                        : asg.status === "submitted"
                        ? "bg-blue-50 text-blue-800 border-blue-200"
                        : "bg-amber-50 text-amber-800 border-amber-200"
                    }`}>
                      {asg.statusLabel}
                    </span>
                  </div>
                  <button type="button" onClick={() => setDetailAssignment(asg)} className="text-left cursor-pointer">
                    <h4 className="text-base font-bold text-slate-900 leading-snug hover:text-[#C69234] transition">
                      {asg.title}
                    </h4>
                  </button>
                  <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">{asg.instructions}</p>
                  <div className="text-xs text-slate-400 flex items-center gap-1.5 pt-1">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>Deadline: <strong className="text-slate-700">{asg.dueDate}, {asg.dueTime}</strong></span>
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <button type="button" onClick={() => setDetailAssignment(asg)}
                    className="px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold transition cursor-pointer">
                    Details
                  </button>
                  {asg.status === "pending" ? (
                    <button type="button" onClick={() => setSubmitModalAssignment(asg)}
                      className="px-5 py-2.5 rounded-xl bg-[#C69234] hover:bg-[#B87A1E] text-white text-xs font-bold shadow-xs transition active:scale-95 cursor-pointer flex items-center gap-1.5">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Submit Assignment</span>
                    </button>
                  ) : asg.status === "graded" ? (
                    <button type="button" onClick={() => setFeedbackAssignment(asg)}
                      className="px-4 py-2.5 rounded-xl bg-[#0B1E36] hover:bg-[#162D4E] text-white text-xs font-bold transition cursor-pointer">
                      View Feedback
                    </button>
                  ) : null}
                </div>
              </div>
            ))}
            {assignments.length === 0 && (
              <div className="rounded-2xl border border-slate-200/80 bg-white p-10 text-center text-xs text-slate-400">
                No assignments have been published for {courseData.code} yet. See all your
                coursework on the <Link href="/dashboard/student/assignments" className="font-bold text-[#C69234] hover:underline">Assignments page</Link>.
              </div>
            )}
          </div>

          {detailAssignment && (
            <AssignmentDetailModal
              assignment={detailAssignment}
              onClose={() => setDetailAssignment(null)}
              onSubmit={(a) => setSubmitModalAssignment(a)}
              onFeedback={(a) => { setDetailAssignment(null); setFeedbackAssignment(a); }}
            />
          )}
          {submitModalAssignment && (
            <AssignmentSubmitModal
              assignment={submitModalAssignment}
              onClose={() => setSubmitModalAssignment(null)}
              onSubmitted={handleSubmittedAssignment}
            />
          )}
          {feedbackAssignment && (
            <AssignmentFeedbackModal
              assignment={feedbackAssignment}
              onClose={() => setFeedbackAssignment(null)}
            />
          )}
        </div>
      )}

      {/* ==================== TAB 5: QUIZZES ==================== */}
      {activeTab === "Quizzes" && (
        <div className="space-y-6">
          {quizStage === "list" && (
            <div className="space-y-4">
              <div>
                <h3 className="text-base font-bold text-slate-900">Course Quizzes & Online Tests</h3>
                <p className="text-xs text-slate-500">
                  Timed assessments · Quiz component is worth 10 of 100 course marks
                  (Assignment 10 + Quiz 10 + Midterm 30 + Final 50)
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs space-y-4 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-amber-50 text-amber-800 border border-amber-200 px-3 py-0.5 text-xs font-bold">
                        Available Now · 1 Attempt
                      </span>
                      <span className="text-xs font-bold text-[#C69234]">10 Marks</span>
                    </div>
                    <h4 className="text-base font-bold text-slate-900 mt-3">
                      Quiz 02: Normalization, BCNF & 3NF Synthesis
                    </h4>
                    <p className="text-xs text-slate-500 mt-1">
                      {quizQuestions.length} questions (MCQ, True/False and Short Answer) covering
                      functional dependencies, candidate keys, and decomposition algorithms.
                    </p>
                    <div className="grid grid-cols-2 gap-2 text-xs text-slate-600 pt-3 mt-3 border-t border-slate-100">
                      <div className="flex items-center gap-1.5">
                        <Timer className="w-3.5 h-3.5 text-slate-400" />
                        <span>Duration: <strong>15 Minutes</strong></span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <HelpCircle className="w-3.5 h-3.5 text-slate-400" />
                        <span>Total: <strong>{quizQuestions.length} Questions</strong></span>
                      </div>
                    </div>
                    {quizScore !== null && (
                      <p className="text-xs font-bold text-emerald-600 pt-3">
                        Your score: {quizScore} / {quizQuestions.length} — counted in the Quiz component (10 marks) of your course grade.
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleOpenQuizInstructions("q-2")}
                    className="w-full py-3 rounded-xl bg-[#C69234] hover:bg-[#B87A1E] text-white text-xs font-bold transition active:scale-95 cursor-pointer shadow-xs flex items-center justify-center gap-2 mt-2"
                  >
                    <span>{quizScore !== null ? "Review Instructions & Retake" : "View Instructions & Start"}</span>
                    <ArrowLeft className="w-3.5 h-3.5 rotate-180" />
                  </button>
                </div>

                <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs space-y-4 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 px-3 py-0.5 text-xs font-bold">
                        Completed & Graded
                      </span>
                      <span className="text-xs font-bold text-emerald-600">Score: 9 / 10</span>
                    </div>
                    <h4 className="text-base font-bold text-slate-900 mt-3">
                      Quiz 01: Relational Algebra & SQL Foundations
                    </h4>
                    <p className="text-xs text-slate-500 mt-1">
                      Completed on Sep 22, 2026 in 11 minutes. This score is part of the Quiz
                      component (10 marks) shown in your course grade breakdown.
                    </p>
                    <div className="text-xs text-slate-400 pt-3 mt-3 border-t border-slate-100">
                      <span>Submitted in 11 minutes · Correct: 9/10</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => { setCurrentQuizId("q-1"); setQuizStage("result"); }}
                    className="w-full py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold transition cursor-pointer"
                  >
                    View Score Details & Review
                  </button>
                </div>
              </div>
            </div>
          )}

          {quizStage === "instructions" && (
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-2xs space-y-5 max-w-2xl">
              <div>
                <span className="text-[10px] font-bold tracking-widest text-[#C69234] uppercase">
                  Before you start
                </span>
                <h3 className="text-lg font-bold text-slate-900 mt-1">
                  Quiz 02: Normalization, BCNF & 3NF Synthesis
                </h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                {[
                  ["Duration", "15 minutes"],
                  ["Total Marks", "10"],
                  ["Questions", String(quizQuestions.length)],
                  ["Attempts", "1"],
                ].map(([label, value]) => (
                  <div key={label} className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
                    <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide">{label}</span>
                    <span className="block text-sm font-black text-slate-900 mt-1">{value}</span>
                  </div>
                ))}
              </div>
              <div className="space-y-2 text-sm text-slate-600 leading-relaxed">
                <p className="font-bold text-slate-900 text-xs uppercase tracking-wide">Instructions</p>
                <p>• Format: Multiple Choice, True/False and Short Answer questions. Each question carries 1 mark.</p>
                <p>• The timer starts when you press Start Quiz and the quiz auto-submits when time runs out.</p>
                <p>• You can move between questions using the number bar and change answers before submitting.</p>
                <p>• Short Answer responses are checked against the expected answer; your instructor may review them.</p>
                <p>• This quiz counts toward the Quiz component (10 of 100 course marks).</p>
              </div>
              <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-100">
                <button type="button" onClick={() => setQuizStage("list")}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 text-xs font-bold hover:bg-slate-50 cursor-pointer">
                  Back to Quizzes
                </button>
                <button type="button" onClick={handleStartQuiz}
                  className="px-6 py-2.5 rounded-xl bg-[#C69234] hover:bg-[#B87A1E] text-white text-xs font-bold cursor-pointer">
                  Start Quiz (15 Mins)
                </button>
              </div>
            </div>
          )}

          {quizStage === "answering" && (
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-2xs space-y-6">
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-[#0B1E36] text-white">
                  <div>
                    <span className="text-[10px] font-bold text-[#D5A754] uppercase tracking-wider">QUIZ 02 IN PROGRESS</span>
                    <h4 className="text-sm font-bold text-white">
                      Question {currentQuestionIdx + 1} of {quizQuestions.length}
                    </h4>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/10 text-white font-mono font-bold text-sm">
                      <Timer className="w-4 h-4 text-[#D5A754]" />
                      <span>{formatTimer(quizTimerSeconds)}</span>
                    </div>
                    <button type="button" onClick={handleSubmitQuiz}
                      className="px-4 py-1.5 rounded-xl bg-[#C69234] hover:bg-[#B87A1E] text-white text-xs font-bold transition cursor-pointer">
                      Finish Quiz
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {quizQuestions.map((q, idx) => {
                    const isAnswered = q.type === "Short Answer"
                      ? Boolean(shortAnswers[idx]?.trim())
                      : selectedAnswers[idx] !== undefined;
                    const isCurrent = idx === currentQuestionIdx;
                    return (
                      <button key={idx} type="button" onClick={() => setCurrentQuestionIdx(idx)}
                        className={`w-9 h-9 rounded-xl text-xs font-bold transition cursor-pointer ${
                          isCurrent
                            ? "bg-[#0B1E36] text-white shadow-2xs ring-2 ring-[#C69234]"
                            : isAnswered
                            ? "bg-emerald-100 text-emerald-800 border border-emerald-300"
                            : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                        }`}>
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-4 pt-2">
                  <span className="inline-block rounded-full bg-blue-50 text-blue-700 border border-blue-200 px-2.5 py-0.5 text-[11px] font-bold">
                    {quizQuestions[currentQuestionIdx].type} · 1 mark
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                    Q{currentQuestionIdx + 1}. {quizQuestions[currentQuestionIdx].question}
                  </h3>

                  {quizQuestions[currentQuestionIdx].type === "Short Answer" ? (
                    <input
                      type="text"
                      value={shortAnswers[currentQuestionIdx] ?? ""}
                      onChange={(e) => setShortAnswers((prev) => ({ ...prev, [currentQuestionIdx]: e.target.value }))}
                      placeholder="Type your answer here…"
                      className="w-full rounded-xl border border-slate-200 bg-white p-3.5 text-sm text-slate-800 focus:outline-hidden focus:border-[#C69234]"
                    />
                  ) : (
                    <div className="space-y-2.5">
                      {quizQuestions[currentQuestionIdx].options?.map((opt, oIdx) => {
                        const isSelected = selectedAnswers[currentQuestionIdx] === oIdx;
                        return (
                          <button key={oIdx} type="button" onClick={() => handleSelectOption(oIdx)}
                            className={`w-full p-4 rounded-2xl border text-left text-xs sm:text-sm font-medium transition cursor-pointer flex items-center justify-between ${
                              isSelected
                                ? "border-[#C69234] bg-amber-50/50 text-slate-900 shadow-2xs font-bold"
                                : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                            }`}>
                            <div className="flex items-center gap-3">
                              <span className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 ${
                                isSelected ? "bg-[#C69234] text-white" : "bg-slate-100 text-slate-500"
                              }`}>
                                {String.fromCharCode(65 + oIdx)}
                              </span>
                              <span>{opt}</span>
                            </div>
                            {isSelected && <Check className="w-4 h-4 text-[#C69234]" />}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <button type="button" disabled={currentQuestionIdx === 0}
                    onClick={() => setCurrentQuestionIdx((p) => p - 1)}
                    className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-40 cursor-pointer flex items-center gap-1.5">
                    <ChevronLeft className="w-4 h-4" /><span>Previous</span>
                  </button>
                  {currentQuestionIdx === quizQuestions.length - 1 ? (
                    <button type="button" onClick={handleSubmitQuiz}
                      className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition cursor-pointer">
                      Submit Final Answers
                    </button>
                  ) : (
                    <button type="button" onClick={() => setCurrentQuestionIdx((p) => p + 1)}
                      className="px-5 py-2 rounded-xl bg-[#0B1E36] hover:bg-[#162D4E] text-white text-xs font-bold transition cursor-pointer flex items-center gap-1.5">
                      <span>Next Question</span><ChevronRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {quizStage === "result" && (
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-2xs space-y-6">
              <div className="text-center space-y-3">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-xs">
                  <Award className="w-9 h-9" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">
                  {currentQuizId === "q-1" ? "Quiz 01 Result" : "Quiz Submitted Successfully!"}
                </h3>
                <p className="text-sm text-slate-500 max-w-md mx-auto">
                  You scored{" "}
                  <strong className="text-emerald-600 font-extrabold text-base">
                    {currentQuizId === "q-1" ? "9 out of 10 (90%)" : `${quizScore ?? 0} out of ${quizQuestions.length} (${(quizScore ?? 0) * 10}%)`}
                  </strong>
                  . This counts toward the Quiz component (10 marks) in your course grade breakdown
                  on the Overview tab.
                </p>
              </div>

              {currentQuizId !== "q-1" && (
                <div className="space-y-2.5">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wide">Answer Review</h4>
                  {quizQuestions.map((q, idx) => {
                    const correct = isAnswerCorrect(q, idx);
                    const yourAnswer = q.type === "Short Answer"
                      ? (shortAnswers[idx] || "—")
                      : q.options?.[selectedAnswers[idx]] ?? "Not answered";
                    const expected = q.type === "Short Answer"
                      ? "Checkpointing"
                      : q.options?.[q.correct ?? 0];
                    return (
                      <div key={q.id} className={`p-4 rounded-2xl border text-xs space-y-1 ${
                        correct ? "border-emerald-200 bg-emerald-50/50" : "border-red-200 bg-red-50/50"
                      }`}>
                        <p className="font-bold text-slate-900">
                          Q{idx + 1} ({q.type}) — {correct ? "Correct ✓" : "Incorrect ✗"}
                        </p>
                        <p className="text-slate-600">{q.question}</p>
                        <p className="text-slate-500">Your answer: <strong className="text-slate-800">{yourAnswer}</strong>
                          {!correct && <> · Correct answer: <strong className="text-emerald-700">{expected}</strong></>}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}

              <div className="flex items-center justify-center gap-3 pt-2">
                <button type="button" onClick={() => setQuizStage("list")}
                  className="px-5 py-2.5 rounded-xl bg-[#0B1E36] text-white text-xs font-bold hover:bg-[#162D4E] transition cursor-pointer">
                  Return to Quizzes List
                </button>
                <button type="button" onClick={() => setActiveTab("Overview")}
                  className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-700 text-xs font-bold hover:bg-slate-50 transition cursor-pointer">
                  View Grade Breakdown
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ==================== TAB 6: EXAMS ==================== */}
      {activeTab === "Exams" && (
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-2xs space-y-6">
          <div>
            <h3 className="text-base font-bold text-slate-900">Examination Schedules & Guidelines</h3>
            <p className="text-xs text-slate-500">Official invigilation halls, syllabi, and past exam questions</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Mid-Term */}
            <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-3">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
                Completed Mid-Term
              </span>
              <h4 className="text-base font-bold text-slate-900">Mid-Term Examination</h4>
              <div className="text-xs text-slate-600 space-y-1">
                <p><strong>Date & Time:</strong> Sep 24, 2026 · 10:00 AM - 11:30 AM</p>
                <p><strong>Venue:</strong> Room 302 (Engineering Building)</p>
                <p><strong>Weightage:</strong> 30 of 100 course marks</p>
                <p><strong>Score:</strong> 26 / 30 (Grade: A)</p>
              </div>
            </div>

            {/* Final Exam */}
            <div className="p-5 rounded-2xl border border-amber-200 bg-amber-50/40 space-y-3">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-300">
                Scheduled · Fall 2026
              </span>
              <h4 className="text-base font-bold text-slate-900">Final Term Comprehensive Exam</h4>
              <div className="text-xs text-slate-700 space-y-1">
                <p><strong>Scheduled Date:</strong> Nov 18, 2026 · 09:30 AM - 12:30 PM</p>
                <p><strong>Venue:</strong> Central Auditorium (Desk Hall A)</p>
                <p><strong>Weightage:</strong> 50 of 100 course marks</p>
                <p><strong>Syllabus:</strong> Comprehensive (Modules 1 through 5)</p>
              </div>
              <p className="text-xs text-slate-700">
                <strong>Quiz component (10 marks):</strong> Quiz 01 — 9 / 10
                {quizScore !== null ? ` · Quiz 02 — ${quizScore} / ${quizQuestions.length}` : " · Quiz 02 pending"}
              </p>
              <button
                type="button"
                onClick={() => alert("Downloading past 3 years Final Exam Question Papers PDF...")}
                className="w-full mt-2 py-2 rounded-xl bg-[#C69234] hover:bg-[#B87A1E] text-white text-xs font-bold transition flex items-center justify-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Past Exam Papers</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== TAB 7: DISCUSSION ==================== */}
      {activeTab === "Discussion" && (
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-2xs space-y-6">
          <div>
            <h3 className="text-base font-bold text-slate-900">Course Discussion & Q&A Forum</h3>
            <p className="text-xs text-slate-500">Ask questions, share insights, and receive verified answers from Dr. Rahman</p>
          </div>

          {/* Post Question Form */}
          <form onSubmit={handlePostQuestion} className="space-y-3 p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
            <textarea
              rows={2}
              value={newQuestionText}
              onChange={(e) => setNewQuestionText(e.target.value)}
              placeholder="Ask a technical question about SQL, normalization, or transactions..."
              className="w-full rounded-xl border border-slate-200 bg-white p-3 text-xs text-slate-800 focus:outline-hidden focus:border-[#C69234] resize-none"
            />
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={!newQuestionText.trim()}
                className="px-5 py-2 rounded-xl bg-[#0B1E36] hover:bg-[#162D4E] text-white text-xs font-bold transition disabled:opacity-50 cursor-pointer flex items-center gap-1.5"
              >
                <Send className="w-3 h-3" />
                <span>Post Question</span>
              </button>
            </div>
          </form>

          {/* Threads List */}
          <div className="space-y-4">
            {discussionThreads.map((th) => (
              <div key={th.id} className="p-5 rounded-2xl border border-slate-100 bg-slate-50/40 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <img src={th.avatar} alt={th.author} className="w-7 h-7 rounded-full object-cover" />
                    <span className="text-xs font-bold text-slate-800">{th.author}</span>
                    <span className="text-[10px] text-slate-400">· {th.time}</span>
                  </div>
                  <span className="text-xs text-slate-400 font-semibold flex items-center gap-1">
                    <ThumbsUp className="w-3.5 h-3.5" />
                    {th.upvotes}
                  </span>
                </div>

                <p className="text-xs sm:text-sm font-semibold text-slate-900 leading-snug">
                  {th.question}
                </p>

                {/* Answers */}
                {th.answers.map((ans) => (
                  <div key={ans.id} className="ml-4 pl-4 border-l-2 border-[#C69234] space-y-1 pt-1">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-bold text-slate-900">{ans.author}</span>
                      {ans.isInstructor && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#C69234] text-white">
                          Verified Instructor
                        </span>
                      )}
                      <span className="text-[10px] text-slate-400">· {ans.time}</span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{ans.text}</p>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================== TAB 8: ANNOUNCEMENTS ==================== */}
      {activeTab === "Announcements" && (
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-2xs space-y-4">
          <div>
            <h3 className="text-base font-bold text-slate-900">Instructor Announcements</h3>
            <p className="text-xs text-slate-500">Official course memos published by {courseData.instructor}</p>
          </div>

          <div className="space-y-4 pt-2">
            {[
              {
                date: "Oct 17, 2026",
                title: "Assignment 04 Submission Deadline Extended",
                text: "Due to server maintenance on the central laboratory server, the submission deadline for Assignment 04 (Normalization) is extended to Sunday, October 25th at 11:59 PM.",
              },
              {
                date: "Oct 10, 2026",
                title: "Quiz 02 Syllabus and Practice Problems Available",
                text: "Quiz 02 will be conducted online next week covering Boyce-Codd Normal Form and minimal keys. Practice slides have been uploaded under the Materials tab.",
              },
              {
                date: "Sep 22, 2026",
                title: "Mid-Term Examination Hall Allotment",
                text: "The mid-term examination will be held in Room 302. Please ensure you carry your university photo ID card and physical stationery.",
              },
            ].map((ann, i) => (
              <div key={i} className="p-5 rounded-2xl border border-slate-100 bg-slate-50/50 space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[#C69234] flex items-center gap-1.5">
                    <Bell className="w-3.5 h-3.5" />
                    Announcement
                  </span>
                  <span className="text-slate-400 font-medium">{ann.date}</span>
                </div>
                <h4 className="text-sm font-bold text-slate-900">{ann.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{ann.text}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
