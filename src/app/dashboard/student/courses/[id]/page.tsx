import StudentCourseDetailView from "@/components/dashboard/student-dashboard/StudentCourseDetailView";

export default async function StudentCourseDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ tab?: string }>;
}) {
  const { id } = await params;
  const { tab } = await searchParams;
  return <StudentCourseDetailView courseId={id} initialTab={tab} />;
}
