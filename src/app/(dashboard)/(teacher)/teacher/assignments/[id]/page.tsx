"use client"

import { AssignmentInfoCard } from "@/app/(dashboard)/components/assignment/detail/AssignmentInfoCard"
import { AssignmentStatsCard } from "@/app/(dashboard)/components/assignment/detail/AssignmentStatsCard"
import { StudentSubmissionsTable } from "@/app/(dashboard)/components/assignment/detail/StudentSubmissionsTable"
import { TeacherAssignmentQuestionsCard } from "@/app/(dashboard)/components/assignment/detail/TeacherAssignmentQuestionsCard"
import getAssignmentDetail from "@/app/(dashboard)/data/queries/assigment/get-assignment-detail.query"
import { PromptCard } from "@/app/components/shared/component/PromptCard"
import { FormHeaderBase } from "@/app/components/shared/header/FormHeaderBase"
import { useAssignmentStats } from "@/app/hooks"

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
    return <div>Loading...</div>
  }

  return (
    <div className="space-y-6">
      <FormHeaderBase
        showBackButton={false}
        showBackButtonText={true}
        backButtonText="Back to list"
      />

      <div className="grid grid-cols-12 gap-6 mx-6">
        <div className="col-span-8 space-y-6">
          <div className="bg-background rounded-[22px] p-6 border border-border">
            <AssignmentInfoCard
              assignmentName={assignmentData.assignmentName}
              instructions={assignmentData.instructions}
              duration={assignmentData.duration}
              onEdit={() => {
                router.push(TEACHER_ROUTES.ASSIGNMENT.EDIT(assignmentId) as Route)
              }}
            />
          </div>

          <div className="bg-background rounded-[22px] p-6 border border-border">
            <TeacherAssignmentQuestionsCard questions={assignmentData.questions} />
          </div>

          <StudentSubmissionsTable
            submissions={assignmentData.submissions}
            assignmentId={assignmentId}
          />
        </div>

        <div className="col-span-4 space-y-6">
          <div className="bg-background rounded-[22px] p-6 border border-border">
            <AssignmentStatsCard
              totalEnrolledStudents={assignmentData.totalEnrolledStudents}
              submittedCount={submittedCount}
              averageGrade={averageGrade}
            />
          </div>

          <PromptCard
            title="Need Help?"
            description="If you have questions about the requirements, check the course discussion board or contact the teacher directly."
            buttonLabel="Open Q&A Discussion"
          />
        </div>
      </div>
    </div>
  )
}
