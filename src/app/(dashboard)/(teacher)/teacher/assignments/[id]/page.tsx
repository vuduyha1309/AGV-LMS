"use client"

import { AssignmentInfoCard } from "@/app/(dashboard)/components/assignment/detail/AssignmentInfoCard"
import { AssignmentStatsCard } from "@/app/(dashboard)/components/assignment/detail/AssignmentStatsCard"
import { StudentSubmissionsTable } from "@/app/(dashboard)/components/assignment/detail/StudentSubmissionsTable"
import { TeacherAssignmentQuestionsCard } from "@/app/(dashboard)/components/assignment/detail/TeacherAssignmentQuestionsCard"
import getAssignmentDetail from "@/app/(dashboard)/data/queries/assigment/get-assignment-detail.query"
import { FormHeaderBase } from "@/components/shared/header/FormHeaderBase"
import { useAssignmentStats } from "@/lib/hooks"

import { DashboardLoading } from "@/components/shared/loading/DashboardLoading"
import { TEACHER_ROUTES } from "@/lib/constants"
import { useQuery } from "@blitzjs/rpc"
import { Route } from "next"
import { useRouter } from "next/navigation"
import { use } from "react"

interface AssignmentDetailPageProps {
  params: Promise<{
    id: string
  }>
}

export default function AssignmentDetailPage({ params }: AssignmentDetailPageProps) {
  const { id: assignmentId } = use(params)
  const [assignmentData, { isLoading }] = useQuery(getAssignmentDetail, assignmentId)
  const { submittedCount, averageGrade } = useAssignmentStats(assignmentData?.submissions || [])
  const router = useRouter()
  if (isLoading || !assignmentData) {
    return <DashboardLoading />
  }

  return (
    <div className="space-y-6">
      <FormHeaderBase
        showBackButton={false}
        showBackButtonText={true}
        backButtonText="Back to list"
      />

      <div className="grid grid-cols-12 gap-6 mx-6">
        <div className="col-span-8">
          <div className="bg-background rounded-[22px] p-6 border border-border">
            <AssignmentInfoCard
              assignmentName={assignmentData.assignmentName || "Không có tiêu đề"}
              description={assignmentData.description}
              instructions={assignmentData.instructions}
              duration={assignmentData.duration}
              maxScore={assignmentData.maxScore}
              assignmentStatus={assignmentData.assignmentStatus}
              canSubmitLate={assignmentData.canSubmitLate}
              shouldShuffleQuestions={assignmentData.shouldShuffleQuestions}
              rubric={assignmentData.rubric}
              onEdit={() => {
                router.push(TEACHER_ROUTES.ASSIGNMENT.EDIT(assignmentId) as Route)
              }}
            />
          </div>
        </div>

        <div className="col-span-4">
          <div className="bg-background rounded-[22px] p-6 border border-border">
            <AssignmentStatsCard
              totalEnrolledStudents={assignmentData.totalEnrolledStudents}
              submittedCount={submittedCount}
              averageGrade={averageGrade}
            />
          </div>
        </div>
      </div>

      <div className="mx-6 space-y-6">
        <TeacherAssignmentQuestionsCard questions={assignmentData.questions} />
        <StudentSubmissionsTable
          submissions={assignmentData.submissions}
          assignmentId={assignmentId}
        />
      </div>
    </div>
  )
}
