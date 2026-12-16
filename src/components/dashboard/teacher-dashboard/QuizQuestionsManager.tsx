"use client";

import React, { useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  Eye,
  HelpCircle,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";
import { QuestionType, QuizQuestion, TeacherQuizLocal } from "./teacherData";

interface QuizQuestionsManagerProps {
  quiz: TeacherQuizLocal;
  onBack: () => void;
  onQuestionsChange: (quizId: string, questions: QuizQuestion[]) => void;
}

const inputCls =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-slate-800 focus:border-[#C69234] focus:ring-1 focus:ring-[#C69234] focus:outline-hidden";
const labelCls = "block text-xs font-bold text-slate-700 mb-1.5";

interface QuestionDraft {
  type: QuestionType;
  text: string;
  marks: string;
  options: string[];
  correctOption: number;
  correctBool: "True" | "False";
  expectedAnswer: string;
}

const emptyDraft = (): QuestionDraft => ({
  type: "MCQ",
  text: "",
  marks: "2",
  options: ["", "", "", ""],
  correctOption: 0,
  correctBool: "True",
  expectedAnswer: "",
});

export default function QuizQuestionsManager({
  quiz,
  onBack,
  onQuestionsChange,
}: QuizQuestionsManagerProps) {
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<QuestionDraft>(emptyDraft());
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [notice, setNotice] = useState("");
  const [showPreview, setShowPreview] = useState(false);

  const totalMarks = quiz.questions.reduce((sum, q) => sum + q.marks, 0);

  const startAdd = () => {
    setEditingId(null);
    setDraft(emptyDraft());
    setShowForm(true);
    setNotice("");
  };

  const startEdit = (q: QuizQuestion) => {
    setEditingId(q.id);
    setDraft({
      type: q.type,
      text: q.text,
      marks: String(q.marks),
      options: q.options ? [...q.options] : ["", "", "", ""],
      correctOption: q.type === "MCQ" ? Number(q.correctAnswer ?? 0) : 0,
      correctBool: q.correctAnswer === "False" ? "False" : "True",
      expectedAnswer: q.expectedAnswer ?? "",
    });
    setShowForm(true);
    setNotice("");
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const base: QuizQuestion = {
      id: editingId ?? `qq-${Date.now()}`,
      type: draft.type,
      text: draft.text.trim(),
      marks: Math.max(1, Number(draft.marks) || 1),
    };
    if (draft.type === "MCQ") {
      base.options = draft.options.map((o) => o.trim());
      base.correctAnswer = String(draft.correctOption);
    } else if (draft.type === "True/False") {
      base.correctAnswer = draft.correctBool;
    } else {
      base.expectedAnswer = draft.expectedAnswer.trim();
    }
    const next = editingId
      ? quiz.questions.map((q) => (q.id === editingId ? base : q))
      : [...quiz.questions, base];
    onQuestionsChange(quiz.id, next);
    setShowForm(false);
    setEditingId(null);
    setNotice(
      editingId
        ? "Question updated. The quiz card now shows the new count and total marks."
        : `Question added. This quiz now has ${next.length} questions · ${next.reduce((s, q) => s + q.marks, 0)} marks.`
    );
  };

  const handleDelete = (q: QuizQuestion) => {
    const next = quiz.questions.filter((item) => item.id !== q.id);
    onQuestionsChange(quiz.id, next);
    setConfirmDeleteId(null);
    setNotice(`Question deleted. This quiz now has ${next.length} questions.`);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div>
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 transition cursor-pointer mb-2"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Quizzes
          </button>
          <h2 className="text-xl font-bold tracking-tight text-slate-900">
            Manage Questions — {quiz.title}
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-slate-500">
            {quiz.courseCode} · {quiz.course} · {quiz.section} · {quiz.date} · {quiz.duration} ·{" "}
            Status: <strong className="text-slate-700">{quiz.status}</strong> ·{" "}
            {quiz.questions.length} questions · {totalMarks} marks total
          </p>
        </div>
        <div className="flex items-center gap-2 self-start">
          <button
            type="button"
            onClick={() => setShowPreview((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
          >
            <Eye className="h-3.5 w-3.5" />
            {showPreview ? "Hide Student Preview" : "Student Preview"}
          </button>
          <button
            type="button"
            onClick={startAdd}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#C69234] hover:bg-[#B87A1E] px-4 py-2.5 text-xs font-bold text-white shadow-2xs transition active:scale-95 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" /> Add Question
          </button>
        </div>
      </div>

      {notice && (
        <div className="flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-800">
          <CheckCircle2 className="h-4 w-4 shrink-0" /> {notice}
        </div>
      )}

      {/* Pre-quiz preview: exactly what students see before starting */}
      {showPreview && (
        <div className="rounded-2xl border-2 border-dashed border-[#C69234]/50 bg-[#FFF8ED] p-5 space-y-3">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#C69234]">
            Student pre-quiz screen (preview)
          </span>
          <h3 className="text-base font-bold text-slate-900">{quiz.title}</h3>
          <p className="text-xs text-slate-600">
            {quiz.courseCode} · {quiz.course} · {quiz.section}
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            {[
              ["Date", quiz.date],
              ["Duration", quiz.duration],
              ["Questions", String(quiz.questions.length)],
              ["Total marks", `${totalMarks} pts`],
            ].map(([k, v]) => (
              <div key={k} className="rounded-xl bg-white border border-slate-200/80 px-3 py-2">
                <span className="block text-[10px] text-slate-400">{k}</span>
                <span className="font-bold text-slate-800">{v}</span>
              </div>
            ))}
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-900 mb-1">Instructions</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              {quiz.instructions || "No instructions were added for this quiz."}
            </p>
          </div>
          <p className="text-[11px] text-slate-400">
            Status shown to students: {quiz.status}
            {quiz.status === "Draft" && " — hidden until you set it to Scheduled or Live."}
            {quiz.status === "Scheduled" && " — visible, attempts open on the quiz date."}
            {quiz.status === "Live" && " — students can start the attempt now."}
            {quiz.status === "Completed" && " — attempts are closed."}
          </p>
        </div>
      )}

      {/* Add / edit question form */}
      {showForm && (
        <form
          onSubmit={handleSave}
          className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs space-y-4"
        >
          <h3 className="text-sm font-bold text-slate-900">
            {editingId ? "Edit Question" : "Add Question"}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className={labelCls}>Question Type</label>
              <select
                value={draft.type}
                onChange={(e) => setDraft({ ...draft, type: e.target.value as QuestionType })}
                className={inputCls}
              >
                <option value="MCQ">Multiple Choice (MCQ)</option>
                <option value="True/False">True / False</option>
                <option value="Short Answer">Short Answer</option>
              </select>
            </div>
            <div>
              <label className={labelCls}>Marks</label>
              <input
                type="number"
                min={1}
                max={50}
                required
                value={draft.marks}
                onChange={(e) => setDraft({ ...draft, marks: e.target.value })}
                className={inputCls}
              />
            </div>
          </div>

          <div>
            <label className={labelCls}>
              Question Text <span className="text-red-500">*</span>
            </label>
            <textarea
              rows={2}
              required
              value={draft.text}
              onChange={(e) => setDraft({ ...draft, text: e.target.value })}
              placeholder="Type the question students will see..."
              className={`${inputCls} resize-none`}
            />
          </div>

          {draft.type === "MCQ" && (
            <div className="space-y-3">
              <label className={labelCls}>
                Options — select the radio button next to the correct answer
              </label>
              {draft.options.map((option, i) => (
                <div key={i} className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="correctOption"
                    checked={draft.correctOption === i}
                    onChange={() => setDraft({ ...draft, correctOption: i })}
                    className="accent-[#C69234] h-4 w-4 shrink-0"
                    aria-label={`Mark option ${String.fromCharCode(65 + i)} as correct`}
                  />
                  <span className="text-xs font-bold text-slate-500 w-4">
                    {String.fromCharCode(65 + i)}.
                  </span>
                  <input
                    type="text"
                    required
                    value={option}
                    onChange={(e) => {
                      const options = [...draft.options];
                      options[i] = e.target.value;
                      setDraft({ ...draft, options });
                    }}
                    placeholder={`Option ${String.fromCharCode(65 + i)}`}
                    className={inputCls}
                  />
                  {draft.correctOption === i && (
                    <span className="rounded-full bg-emerald-50 text-emerald-700 px-2 py-0.5 text-[10px] font-bold shrink-0">
                      Correct
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}

          {draft.type === "True/False" && (
            <div>
              <label className={labelCls}>Correct Answer</label>
              <div className="flex items-center gap-3">
                {(["True", "False"] as const).map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setDraft({ ...draft, correctBool: v })}
                    className={`rounded-xl px-5 py-2.5 text-xs font-bold border transition cursor-pointer ${
                      draft.correctBool === v
                        ? "border-[#C69234] bg-[#FFF8ED] text-[#C69234]"
                        : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>
          )}

          {draft.type === "Short Answer" && (
            <div>
              <label className={labelCls}>
                Expected Answer / Marking Rubric <span className="text-red-500">*</span>
              </label>
              <textarea
                rows={3}
                required
                value={draft.expectedAnswer}
                onChange={(e) => setDraft({ ...draft, expectedAnswer: e.target.value })}
                placeholder="Model answer and how marks are awarded (students never see this)..."
                className={`${inputCls} resize-none`}
              />
            </div>
          )}

          <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => {
                setShowForm(false);
                setEditingId(null);
              }}
              className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-[#C69234] hover:bg-[#B87A1E] px-6 py-2.5 text-xs font-bold text-white shadow-sm transition active:scale-95 cursor-pointer"
            >
              {editingId ? "Save Question" : "Add Question"}
            </button>
          </div>
        </form>
      )}

      {/* Questions list */}
      {quiz.questions.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
          <HelpCircle className="w-10 h-10 mx-auto text-slate-300 mb-2" />
          <p className="text-sm font-semibold text-slate-700">No questions yet</p>
          <p className="text-xs text-slate-400 mt-1">
            Click Add Question. The quiz card count and total marks update automatically.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {quiz.questions.map((q, idx) => (
            <div
              key={q.id}
              className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs space-y-3"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-slate-900 text-white px-2.5 py-0.5 text-[11px] font-bold">
                  Q{idx + 1}
                </span>
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
                  {q.type}
                </span>
                <span className="text-xs font-bold text-[#C69234]">{q.marks} marks</span>
                <span className="ml-auto flex items-center gap-2">
                  {confirmDeleteId === q.id ? (
                    <>
                      <span className="text-xs font-semibold text-red-600">Delete?</span>
                      <button
                        type="button"
                        onClick={() => handleDelete(q)}
                        className="px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs font-bold cursor-pointer"
                      >
                        Yes
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 cursor-pointer"
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        type="button"
                        title="Edit question"
                        onClick={() => startEdit(q)}
                        className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 transition cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        title="Delete question"
                        onClick={() => setConfirmDeleteId(q.id)}
                        className="p-2 rounded-xl border border-slate-200 text-red-500 hover:bg-red-50 transition cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </>
                  )}
                </span>
              </div>

              <p className="text-sm font-semibold text-slate-900">{q.text}</p>

              {q.type === "MCQ" && q.options && (
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {q.options.map((option, i) => {
                    const isCorrect = Number(q.correctAnswer) === i;
                    return (
                      <li
                        key={i}
                        className={`flex items-center gap-2 rounded-xl border px-3 py-2 ${
                          isCorrect
                            ? "border-emerald-200 bg-emerald-50 text-emerald-800 font-semibold"
                            : "border-slate-100 bg-slate-50 text-slate-600"
                        }`}
                      >
                        <span className="font-bold">{String.fromCharCode(65 + i)}.</span>
                        {option}
                        {isCorrect && <CheckCircle2 className="h-3.5 w-3.5 ml-auto shrink-0" />}
                      </li>
                    );
                  })}
                </ul>
              )}
              {q.type === "True/False" && (
                <p className="text-xs text-slate-600">
                  Correct answer:{" "}
                  <span className="rounded-full bg-emerald-50 text-emerald-700 px-2.5 py-0.5 font-bold">
                    {q.correctAnswer}
                  </span>
                </p>
              )}
              {q.type === "Short Answer" && (
                <div className="rounded-xl bg-slate-50 border border-slate-100 px-3.5 py-2.5 text-xs text-slate-600">
                  <span className="font-bold text-slate-700">Expected answer / rubric: </span>
                  {q.expectedAnswer}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
