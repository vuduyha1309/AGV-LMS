"use client"

import { useBreadcrumbLabel } from "@/lib/hooks/common"
import { useParams } from "next/navigation"
import { Suspense } from "react"

import { AssignmentResultsCard } from "@/app/(dashboard)/components/learning-process/AssignmentResultsCard"
import { CourseProgressCard } from "@/app/(dashboard)/components/learning-process/CourseProgressCard"
import { ModuleProgressCard } from "@/app/(dashboard)/components/learning-process/ModuleProgressCard"
import { PerformanceCard } from "@/app/(dashboard)/components/learning-process/PerformanceCard"
import { RecentActivityCard } from "@/app/(dashboard)/components/learning-process/RecentActivityCard"
import { StudentDetailHeader } from "@/app/(dashboard)/components/learning-process/StudentDetailHeader"
import { StudentInfoCard } from "@/app/(dashboard)/components/learning-process/StudentInfoCard"
import { useStudentDetailLogic } from "@/lib/hooks/student/useStudentDetail"

const StudentDetailView = () => {
  const {
    student,
    courses,
    activeCourse,
    statsData,
    selectedCourseId,
    setSelectedCourseId,
    uiState: { isLoading, isNotFound, isEmpty, isMounted },
  } = useStudentDetailLogic()
  const { studentId } = useParams()

  useBreadcrumbLabel(studentId as string, student?.name)

  if (!isMounted || isLoading)
    return <div className="p-10 text-center text-muted-foreground">Đang tải dữ liệu hồ sơ...</div>

  if (isNotFound || !student)
    return <div className="text-center p-10">Không tìm thấy sinh viên</div>

  return (
    <div className="min-h-screen bg-gray-50/50 p-6 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">
        <StudentDetailHeader
          studentName={student.name}
          currentCourseTitle={activeCourse?.title}
          grade={statsData.grade}
          courses={courses}
          selectedCourseId={selectedCourseId}
          onCourseChange={setSelectedCourseId}
          isEmpty={isEmpty}
        />

        {!isEmpty && activeCourse ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            <div className="lg:col-span-1 space-y-6 sticky top-6">
              <StudentInfoCard
                student={student}
                stats={{
                  totalCourses: statsData.totalCourses,
                  completedCourses: statsData.completedCourses,
                }}
              />
              <CourseProgressCard
                totalProgress={activeCourse.totalProgress || 0}
                completedLessons={statsData.completedLessons}
                totalLessons={statsData.totalLessons}
                enrollmentDate={activeCourse.enrollmentDate || new Date()}
                lastActiveAt={activeCourse.lastActiveAt || new Date()}
              />
              <PerformanceCard avgScore={statsData.avgScore} grade={statsData.grade} />
            </div>

            <div className="space-y-6 lg:col-span-2">
              <ModuleProgressCard modules={activeCourse.modules} />
              <AssignmentResultsCard assignments={activeCourse.assignments} />
              <RecentActivityCard activities={statsData.activities} />
            </div>
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-[22px] border border-border shadow-sm">
            <h3 className="text-lg font-semibold text-foreground">Chưa đăng ký khóa học</h3>
            <p className="text-muted-foreground mt-1">Sinh viên này chưa tham gia khóa học nào.</p>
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
