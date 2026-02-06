"use client"

import { AssignmentInfoCard } from "@/app/(dashboard)/components/assignment/detail/AssignmentInfoCard"
import { AssignmentStatsCard } from "@/app/(dashboard)/components/assignment/detail/AssignmentStatsCard"
import { StudentSubmissionsTable } from "@/app/(dashboard)/components/assignment/detail/StudentSubmissionsTable"
import getAssignmentDetail from "@/app/(dashboard)/data/queries/assigment/get-assignment-detail.query"
import { FormHeaderBase } from "@/components/shared/header/FormHeaderBase"
import { useAssignmentStats } from "@/lib/hooks"

import { DashboardLoading } from "@/components/shared/loading/DashboardLoading"
import { FORM_HEADER_ICONS, TEACHER_ROUTES } from "@/lib/constants"
import { useBreadcrumbLabel } from "@/lib/hooks/common"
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

  useBreadcrumbLabel(assignmentId, assignmentData?.assignmentName)

  if (isLoading || !assignmentData) {
    return <DashboardLoading />
  }

  return (
    <div className="space-y-6">
      <FormHeaderBase
        showBackButton={true}
        title={"Chi tiết bài tập"}
        backButtonIcon={FORM_HEADER_ICONS.ARROW_LEFT}
        description={assignmentData.assignmentName || "Không có tiêu đề"}
      />

      <div className="grid grid-cols-12 gap-6 mx-6">
        <div className="col-span-8">
          <AssignmentInfoCard
            assignmentName={assignmentData.assignmentName || "Không có tiêu đề"}
            description={assignmentData.description}
            instructions={assignmentData.instructions}
            duration={assignmentData.duration}
            maxScore={assignmentData.maxScore}
            assignmentStatus={assignmentData.assignmentStatus}
            questions={assignmentData.questions}
            canSubmitLate={assignmentData.canSubmitLate}
            shouldShuffleQuestions={assignmentData.shouldShuffleQuestions}
            rubric={assignmentData.rubric}
            tags={assignmentData.tags}
            attachments={assignmentData.attachments}
            onEdit={() => {
              router.push(TEACHER_ROUTES.ASSIGNMENT.EDIT(assignmentId) as Route)
            }}
          />
          <StudentSubmissionsTable
            submissions={assignmentData.submissions}
            assignmentId={assignmentId}
          />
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
    </div>
  )
}
