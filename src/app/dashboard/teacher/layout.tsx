"use client";

import React from "react";
import { usePathname } from "next/navigation";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { teacherUser, teacherNavItems } from "@/components/dashboard/teacher-dashboard/navItems";

export default function TeacherDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  // Determine active nav item from current URL path
  const getActiveTab = () => {
    if (!pathname || pathname === "/dashboard/teacher" || pathname === "/dashboard/teacher/") {
      return "dashboard";
    }
    const segment = pathname.replace("/dashboard/teacher/", "").split("/")[0];
    if (segment === "upload-lecture") return "courses";
    return segment || "dashboard";
  };

  return (
    <DashboardLayout
      portalTitle="ABK e-Learning"
      user={teacherUser}
      navItems={teacherNavItems}
      activeTab={getActiveTab()}
      onSelectTab={() => {}}
    >
      <div className="w-full">{children}</div>
    </DashboardLayout>
  );
}
