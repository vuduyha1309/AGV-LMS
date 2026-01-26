"use client"

import { CourseProgressList } from "@/app/(dashboard)/components/process/CourseProgressList"
import { LearningStreakCard } from "@/app/(dashboard)/components/process/LearningStreakCard"
import { OverallProgressCard } from "@/app/(dashboard)/components/process/OverallProgressCard"
import { RecentGradesCard } from "@/app/(dashboard)/components/process/RecentGradesChart"
import { Skeleton } from "@/components/ui/skeleton"
import { STUDENT_PROGRESS_UI } from "@/lib/constants/student-progress.constants"
import { useStudentProgress } from "@/lib/hooks/student/useStudentProgress"
import { Suspense } from "react"

const ProgressSkeleton = () => {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Skeleton className="h-[172px] rounded-[22px] bg-muted" />
        <Skeleton className="h-[172px] rounded-[22px] bg-muted" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Skeleton className="h-[400px] rounded-[22px] bg-muted" />
        <Skeleton className="h-[400px] rounded-[22px] bg-muted" />
      </div>
    </div>
  )
}

const StudentProgressView = () => {
  const { data, isLoading } = useStudentProgress()

  if (isLoading) return <ProgressSkeleton />

  return (
    <div className="space-y-8">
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
    <div className="p-6 bg-background min-h-screen font-sans text-foreground">
      <div className="max-w-[1400px] mx-auto space-y-8">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">{PAGE.TITLE}</h1>
          <p className="text-muted-foreground">{PAGE.DESCRIPTION}</p>
        </div>

        <Suspense fallback={<ProgressSkeleton />}>
          <StudentProgressView />
        </Suspense>
      </div>
    </div>
  )
}
