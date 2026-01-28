"use client"

import {
  StudentAssignmentInfoCard,
  StudentAssignmentQuestionsCard,
  StudentAssignmentReviewCard,
  StudentAssignmentStatusCard,
  StudentAssignmentSubmissionCard,
} from "@/app/(dashboard)/components/assignment/detail"
import { PromptCard } from "@/components/shared/component/PromptCard"
import { FormHeaderBase } from "@/components/shared/header/FormHeaderBase"
import { DashboardLoading } from "@/components/shared/loading/DashboardLoading"
import { useStudentAssignment } from "@/lib/hooks/student/useStudentAssignment"
import { use } from "react"

interface StudentAssignmentDetailPageProps {
  params: Promise<{
    id: string
  }>
  searchParams?: Promise<{
    lessonId?: string
  }>
}

export default function StudentAssignmentDetailPage({
  params,
  searchParams,
}: StudentAssignmentDetailPageProps) {
  const { id: assignmentId } = use(params)
  const { lessonId } = use(searchParams || Promise.resolve({ lessonId: undefined }))

  const {
    assignmentData,
    isLoading,
    questionsCardRef,
    answers,
    setAnswers,
    canDoAssignment,
    onSubmit,
  } = useStudentAssignment(assignmentId, lessonId)

  if (isLoading || !assignmentData) {
    return <DashboardLoading />
  }

  return (
    <div
      className={canDoAssignment ? "fixed inset-0 overflow-auto bg-background z-50" : "space-y-6"}
    >
      <FormHeaderBase
        showBackButton={false}
        showBackButtonText={true}
        backButtonText="Quay lại danh sách"
      />

      <div
        className={`grid gap-6 ${canDoAssignment ? "p-6 mx-auto max-w-7xl" : "mx-6"} ${
          canDoAssignment ? "grid-cols-12" : "grid-cols-12"
        }`}
      >
        <div className={canDoAssignment ? "col-span-12" : "col-span-8"}>
          <div className="bg-background rounded-[22px] p-6 border border-border">
            <StudentAssignmentInfoCard
              title={assignmentData.title}
              description={assignmentData.description}
              instructions={assignmentData.instructions}
              duration={assignmentData.duration}
              maxScore={assignmentData.maxScore}
              courseName={assignmentData.courseName}
              submissionStatus={assignmentData.submission?.status}
            />
          </div>
        </div>

        {!canDoAssignment && (
          <div className="col-span-4">
            <div className="bg-background rounded-[22px] p-6 border border-border">
              <StudentAssignmentStatusCard
                submission={assignmentData.submission}
                maxScore={assignmentData.maxScore}
              />
            </div>
          </div>
        )}
      </div>

      <div className={`${canDoAssignment ? "p-6 mx-auto max-w-7xl" : "mx-6"} space-y-6`}>
        {canDoAssignment && (
          <>
            <StudentAssignmentQuestionsCard
              ref={questionsCardRef}
              questions={assignmentData.questions}
              initialAnswers={answers}
              onAnswersChange={(newAnswers) => {
                setAnswers(newAnswers)
              }}
            />
            <StudentAssignmentSubmissionCard onSubmit={onSubmit} isLoading={isLoading} />
          </>
        )}

        {!canDoAssignment && assignmentData.submission?.answers && (
          <StudentAssignmentReviewCard
            questions={assignmentData.questions}
            submittedAnswers={assignmentData.submission.answers}
          />
        )}

        <div className="flex justify-center">
          <div className="w-1/2">
            <PromptCard
              title="Cần giúp đỡ?"
              description="Nếu bạn có câu hỏi về yêu cầu, hãy kiểm tra bảng thảo luận của khóa học hoặc liên hệ với giáo viên trực tiếp."
              buttonLabel="Mở diễn đàn Q&A"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
