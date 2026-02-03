"use client"

import { CourseProgressList } from "@/app/(dashboard)/components/process/CourseProgressList"
import { LearningStreakCard } from "@/app/(dashboard)/components/process/LearningStreakCard"
import { OverallProgressCard } from "@/app/(dashboard)/components/process/OverallProgressCard"
import { RecentGradesCard } from "@/app/(dashboard)/components/process/RecentGradesChart"
import { PageHeader } from "@/components/shared/component/PageHeader"

import { DashboardLoading } from "@/components/shared/loading/DashboardLoading"
import { STUDENT_PROGRESS_UI } from "@/lib/constants/student-progress.constants"
import { useStudentProgress } from "@/lib/hooks/student/useStudentProgress"

const StudentProgressView = () => {
  const { data, isLoading } = useStudentProgress()

  if (isLoading) {
    return (
      <DashboardLoading
        showLogo={false}
        message="Đang phân tích dữ liệu học tập..."
        className="min-h-[500px] border border-dashed border-border/50 rounded-[22px]"
      />
    )
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="h-[172px] min-w-0">
          <OverallProgressCard percentage={data.overallProgress} />
        </div>

        <div className="h-[172px] min-w-0">
          <LearningStreakCard streak={data.learningStreak} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="h-[400px] min-w-0">
          <CourseProgressList courses={data.courseDetails} />
        </div>

        <div className="h-[400px] min-w-0">
          <RecentGradesCard grades={data.recentGrades} />
        </div>
      </div>
    </div>
  )
}

export default function StudentProgressPage() {
  const { PAGE } = STUDENT_PROGRESS_UI

  return (
    <div className="space-y-6 px-4 lg:px-6 h-full">
      <div className="space-y-8 w-full">
        <PageHeader title={PAGE.TITLE} description={PAGE.DESCRIPTION} />

        <StudentProgressView />
      </div>
    </div>
  )
}
