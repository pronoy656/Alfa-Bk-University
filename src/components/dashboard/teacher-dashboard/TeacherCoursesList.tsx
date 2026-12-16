"use client";

import React, { useState } from "react";
import { Plus } from "lucide-react";
import { TeacherCourse } from "@/components/dashboard/types";
import { dashboardTeacherData } from "@/data";
import UploadLectureModal from "./UploadLectureModal";
import { courseByCode } from "./teacherData";

interface TeacherCoursesListProps {
  onSelectCourse: (courseId: string) => void;
}

export default function TeacherCoursesList({
  onSelectCourse,
}: TeacherCoursesListProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCourseForLecture, setSelectedCourseForLecture] = useState("CSE-305");
  const courses = dashboardTeacherData.courses as TeacherCourse[];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            My Courses
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-500">
            {courses.length} active courses this semester · Fall 2026 Semester
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setSelectedCourseForLecture("CSE-305");
            setIsModalOpen(true);
          }}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#C69234] hover:bg-[#B87A1E] px-4 py-2.5 text-xs font-bold text-white shadow-2xs transition active:scale-95 cursor-pointer self-start sm:self-auto"
        >
          <Plus className="h-3.5 w-3.5" />
          Add Lecture
        </button>
      </div>

      {/* 2x2 Grid of Course Cards matching Figma */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {courses.map((course) => (
          <div
            key={course.id}
            onClick={() => onSelectCourse(course.id)}
            className="group rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs transition duration-300 hover:border-slate-300 hover:shadow-xs cursor-pointer flex flex-col justify-between"
          >
            <div>
              {/* Top Row: Code Badge + Enrolled Count */}
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                  {course.code} · {course.credits} Credits · {courseByCode(course.code).section}
                </span>
                <span className="text-xs font-bold text-[#C69234]">
                  {course.enrolled} Students Enrolled
                </span>
              </div>

              {/* Course Title */}
              <h2 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-blue-700 transition">
                {courseByCode(course.code).title}
              </h2>

              {/* Progress Bar in Gold matching Figma */}
              <div className="mt-6">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-slate-400 font-medium">Syllabus Progress</span>
                  <span className="font-bold text-slate-800">{course.progress}%</span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#C69234] transition-all duration-500"
                    style={{ width: `${course.progress}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Footer Row */}
            <div className="mt-6 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
              <span>Last active: {course.lastActive}</span>
              <span className="font-semibold text-slate-700 group-hover:text-blue-700 transition">
                Manage Course →
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Upload Lecture Modal */}
      <UploadLectureModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        defaultCourseCode={selectedCourseForLecture}
      />
    </div>
  );
}
