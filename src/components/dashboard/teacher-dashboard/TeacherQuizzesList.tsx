"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Eye,
  HelpCircle,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";
import CreateQuizModal from "./CreateQuizModal";
import QuizQuestionsManager from "./QuizQuestionsManager";
import {
  INITIAL_QUIZZES,
  QuizQuestion,
  QuizStatus,
  TeacherQuizLocal,
} from "./teacherData";

const STATUS_BADGE: Record<QuizStatus, string> = {
  Draft: "bg-slate-100 text-slate-600",
  Scheduled: "bg-blue-50 text-blue-700",
  Live: "bg-emerald-50 text-emerald-700",
  Completed: "bg-amber-50 text-amber-700",
};

interface TeacherQuizzesListProps {
  fixedCourseCode?: string;
  embedded?: boolean;
}

export default function TeacherQuizzesList({
  fixedCourseCode,
  embedded = false,
}: TeacherQuizzesListProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editing, setEditing] = useState<TeacherQuizLocal | null>(null);
  const [quizzes, setQuizzes] = useState<TeacherQuizLocal[]>(INITIAL_QUIZZES);
  const [openQuizId, setOpenQuizId] = useState<string | null>(null);
  const [previewQuizId, setPreviewQuizId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [notice, setNotice] = useState("");

  const handleQuizSaved = (saved: TeacherQuizLocal) => {
    setQuizzes((prev) => {
      const exists = prev.some((q) => q.id === saved.id);
      return exists ? prev.map((q) => (q.id === saved.id ? saved : q)) : [saved, ...prev];
    });
    setNotice(
      `“${saved.title}” saved as ${saved.status} for ${saved.courseCode} · ${saved.section}. Open Manage Questions to add or edit questions.`
    );
  };

  const handleQuestionsChange = (quizId: string, questions: QuizQuestion[]) => {
    setQuizzes((prev) => prev.map((q) => (q.id === quizId ? { ...q, questions } : q)));
  };

  const handleDelete = (quiz: TeacherQuizLocal) => {
    setQuizzes((prev) => prev.filter((q) => q.id !== quiz.id));
    setConfirmDeleteId(null);
    setNotice(`“${quiz.title}” deleted.`);
  };

  const openQuiz = quizzes.find((q) => q.id === openQuizId) ?? null;
  if (openQuiz) {
    return (
      <QuizQuestionsManager
        quiz={openQuiz}
        onBack={() => setOpenQuizId(null)}
        onQuestionsChange={handleQuestionsChange}
      />
    );
  }

  const scoped = fixedCourseCode
    ? quizzes.filter((q) => q.courseCode === fixedCourseCode)
    : quizzes;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          {embedded ? (
            <h2 className="text-base sm:text-lg font-bold text-slate-900">
              Course Quizzes
            </h2>
          ) : (
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Quizzes & Online Assessments
            </h1>
          )}
          <p className="mt-1 text-xs sm:text-sm text-slate-500">
            Manage MCQ, True/False and Short Answer tests, timed exams, and publish states
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditing(null);
            setIsModalOpen(true);
          }}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#C69234] hover:bg-[#B87A1E] px-4 py-2.5 text-xs font-bold text-white shadow-2xs transition active:scale-95 cursor-pointer self-start sm:self-auto"
        >
          <Plus className="h-3.5 w-3.5" />
          Create New Quiz
        </button>
      </div>

      {notice && (
        <div className="flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-800">
          <CheckCircle2 className="h-4 w-4 shrink-0" /> {notice}
        </div>
      )}

      {scoped.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
          <HelpCircle className="w-10 h-10 mx-auto text-slate-300 mb-2" />
          <p className="text-sm font-semibold text-slate-700">No quizzes for this course yet</p>
          <p className="text-xs text-slate-400 mt-1">
            Click Create New Quiz, then add questions from Manage Questions.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {scoped.map((quiz) => {
            const questionCount = quiz.questions.length;
            const totalMarks = quiz.questions.reduce((sum, q) => sum + q.marks, 0);
            const showPreview = previewQuizId === quiz.id;
            return (
              <div
                key={quiz.id}
                className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                    {quiz.courseCode} · {quiz.course} · {quiz.section}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${STATUS_BADGE[quiz.status]}`}
                  >
                    {quiz.status}
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-900">{quiz.title}</h3>

                <div className="grid grid-cols-4 gap-2 py-2 border-y border-slate-100 text-xs text-slate-600">
                  <div>
                    <span className="block text-[10px] text-slate-400">Date</span>
                    <span className="font-semibold">{quiz.date}</span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-400">Duration</span>
                    <span className="font-semibold">{quiz.duration}</span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-400">Questions</span>
                    <span className="font-semibold">{questionCount}</span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-400">Marks</span>
                    <span className="font-semibold">{totalMarks} pts</span>
                  </div>
                </div>

                {showPreview && (
                  <div className="rounded-xl border-2 border-dashed border-[#C69234]/50 bg-[#FFF8ED] px-4 py-3 space-y-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#C69234]">
                      Student pre-quiz screen
                    </span>
                    <p className="text-xs font-bold text-slate-900">{quiz.title}</p>
                    <p className="text-[11px] text-slate-600">
                      {quiz.date} · {quiz.duration} · {questionCount} questions · {totalMarks}{" "}
                      marks · Status: {quiz.status}
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      <strong className="text-slate-800">Instructions:</strong>{" "}
                      {quiz.instructions || "No instructions were added for this quiz."}
                    </p>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
                  <span className="text-slate-400">
                    Submissions: <strong className="text-slate-700">{quiz.submissions}</strong>
                  </span>
                  {confirmDeleteId === quiz.id ? (
                    <span className="flex items-center gap-2">
                      <span className="font-semibold text-red-600">Delete quiz?</span>
                      <button
                        type="button"
                        onClick={() => handleDelete(quiz)}
                        className="px-3 py-1.5 rounded-lg bg-red-600 text-white font-bold cursor-pointer"
                      >
                        Yes
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="px-3 py-1.5 rounded-lg border border-slate-200 font-semibold text-slate-600 cursor-pointer"
                      >
                        Cancel
                      </button>
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <button
                        type="button"
                        title="Preview student pre-quiz screen"
                        onClick={() => setPreviewQuizId(showPreview ? null : quiz.id)}
                        className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 transition cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        title="Edit quiz"
                        onClick={() => {
                          setEditing(quiz);
                          setIsModalOpen(true);
                        }}
                        className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 transition cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        title="Delete quiz"
                        onClick={() => setConfirmDeleteId(quiz.id)}
                        className="p-2 rounded-xl border border-slate-200 text-red-500 hover:bg-red-50 transition cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setOpenQuizId(quiz.id)}
                        className="font-bold text-[#0B1E36] hover:underline cursor-pointer"
                      >
                        Manage Questions →
                      </button>
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      <CreateQuizModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditing(null);
        }}
        initialQuiz={editing}
        defaultCourseCode={fixedCourseCode}
        onQuizSaved={handleQuizSaved}
      />
    </div>
  );
}
