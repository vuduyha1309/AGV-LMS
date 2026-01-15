"use client"

import { GradingCard, GradingReviewCard } from "@/app/(dashboard)/components/assignment/grading"
import { StudentInfoCard } from "@/app/(dashboard)/components/assignment/grading/StudentInfoCard"
import getSubmissionForGrading from "@/app/(dashboard)/data/queries/submission/get-submission-for-grading.query"
import { FormHeaderBase } from "@/app/components/shared/header/FormHeaderBase"
import { useQuery } from "@blitzjs/rpc"
import { ChevronLeft } from "lucide-react"
import { use } from "react"

interface TeacherGradingPageProps {
  params: Promise<{
    submissionId: string
  }>
}

export default function TeacherGradingPage({ params }: TeacherGradingPageProps) {
  const { submissionId } = use(params)
  const [submission, { isLoading }] = useQuery(getSubmissionForGrading, submissionId)

  if (isLoading || !submission) {
    return <div>Loading...</div>
  }

  return (
    <div className="space-y-6">
      <FormHeaderBase
        showBackButton={false}
        showBackButtonText={true}
        backButtonText="Quay lại"
        backButtonIcon={ChevronLeft}
        title="Chấm bài tập"
        description={`Bài tập ${submission.assignment.title}`}
      />

      <div className="grid grid-cols-12 gap-6 mx-6">
        <div className="col-span-8 space-y-6">
          <StudentInfoCard student={submission.student} submittedAt={submission.submittedAt} />

          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Bài nộp của sinh viên</h2>
            <GradingReviewCard
              questions={submission.assignment.AssignmentQuestion}
              submittedAnswers={submission.answers}
            />
          </div>
        </div>

        <div className="col-span-4">
          <GradingCard submissionId={submission.id} studentId={submission.studentId} />
        </div>
      </div>
    </div>
  )
}
