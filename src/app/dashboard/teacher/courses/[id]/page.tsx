"use client";

import React from "react";
import { useParams, useRouter } from "next/navigation";
import { CourseDetailModules } from "@/components/dashboard/teacher-dashboard";

export default function CourseDetailPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  // Course ids in the list look like "cse-305"; canonical codes are "CSE-305".
  const courseCode = (params?.id ?? "cse-305").toUpperCase();

  return (
    <CourseDetailModules
      courseCode={courseCode}
      onBackToCourses={() => {
        router.push("/dashboard/teacher/courses");
      }}
    />
  );
}
