"use client"

import { AssignmentResultsCard } from "@/app/(dashboard)/components/learning-process/AssignmentResultsCard"
import { CourseProgressCard } from "@/app/(dashboard)/components/learning-process/CourseProgressCard"
import { ModuleProgressCard } from "@/app/(dashboard)/components/learning-process/ModuleProgressCard"
import { PerformanceCard } from "@/app/(dashboard)/components/learning-process/PerformanceCard"
import { RecentActivityCard } from "@/app/(dashboard)/components/learning-process/RecentActivityCard"
import { StudentInfoCard } from "@/app/(dashboard)/components/learning-process/StudentInfoCard"
import { Badge } from "@/app/components/ui/badge"
import { useStudentLearning } from "@/app/hooks/student/useStudentLearning"
import { useStudentStats } from "@/app/hooks/student/useStudentStats"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { Suspense, useEffect, useState } from "react"

const StudentDetailView = () => {
  const { student, courses, currentCourse, modules, assignments, isLoading, isNotFound, isEmpty } =
    useStudentLearning()

  const statsData = useStudentStats({
    currentCourse,
    modules,
    assignments,
    courses,
  })

  const [isMounted, setIsMounted] = useState(false)
  useEffect(() => {
    setIsMounted(true)
  }, [])

  if (!isMounted || isLoading)
    return <div className="p-10 text-center text-muted-foreground">Đang tải dữ liệu hồ sơ...</div>
  if (isNotFound || !student)
    return <div className="text-center p-10">Không tìm thấy sinh viên</div>

  return (
    <div className="min-h-screen bg-gray-50/50 p-6 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* --- HEADER --- */}
        <div className="flex flex-row justify-between items-start">
          <div className="flex flex-row items-start gap-4">
            <Link
              href="/teacher/students"
              className="group flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors mt-1.5"
            >
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              Quay lại
            </Link>

            <div className="space-y-1">
              <h1 className="text-2xl font-bold tracking-tight text-foreground">Tiến độ học tập</h1>
              <p className="text-muted-foreground text-sm">
                {student.name} <span className="mx-1 text-muted-foreground/50">|</span>{" "}
                {currentCourse?.title}
              </p>
            </div>
          </div>

          <div>
            <Badge
              variant="secondary"
              className="px-4 py-1.5 text-sm font-medium bg-white shadow-sm border border-border text-foreground"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-foreground mr-2 inline-block mb-0.5 opacity-50" />
              {statsData.grade}
            </Badge>
          </div>
        </div>

        {/* MAIN GRID */}
        {!isEmpty ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            <div className="lg:col-span-1">
              <div className="space-y-6 sticky top-6">
                <StudentInfoCard
                  student={student}
                  stats={{
                    totalCourses: statsData.totalCourses,
                    completedCourses: statsData.completedCourses,
                  }}
                />

                <CourseProgressCard
                  totalProgress={currentCourse?.totalProgress || 0}
                  completedLessons={statsData.completedLessons}
                  totalLessons={statsData.totalLessons}
                  enrollmentDate={currentCourse?.enrollmentDate || new Date()}
                  lastActiveAt={currentCourse?.lastActiveAt || new Date()}
                />

                <PerformanceCard avgScore={statsData.avgScore} grade={statsData.grade} />
              </div>
            </div>

            <div className="space-y-6 lg:col-span-2">
              <ModuleProgressCard modules={modules} />
              <AssignmentResultsCard assignments={assignments} />
              <RecentActivityCard activities={statsData.activities} />
            </div>
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-xl border shadow-sm">
            <h3 className="text-lg font-semibold">Chưa đăng ký khóa học</h3>
            <p className="text-muted-foreground">Sinh viên này chưa tham gia khóa học nào.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default function StudentDetailPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <StudentDetailView />
    </Suspense>
  )
}
