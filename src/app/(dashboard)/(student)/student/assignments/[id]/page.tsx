"use client"

import {
  AssignmentInfoCard,
  StudentAssignmentQuestionsCard,
  StudentAssignmentReviewCard,
  StudentAssignmentStatusCard,
  StudentAssignmentSubmissionCard,
} from "@/app/(dashboard)/components/assignment/detail"
import getStudentAssignmentDetail from "@/app/(dashboard)/data/queries/assigment/get-student-assignment-detail.query"
import { PromptCard } from "@/app/components/shared/component/PromptCard"
import { FormHeaderBase } from "@/app/components/shared/header/FormHeaderBase"
import { useSubmissionAutosave } from "@/app/hooks/assignment/useSubmissionAutosave"
import { useSubmitAssignment } from "@/app/hooks/assignment/useSubmitAssignment"
import { useQuery } from "@blitzjs/rpc"
import { SubmissionStatus } from "@prisma/client"
import { use, useEffect, useRef, useState } from "react"

interface StudentAssignmentDetailPageProps {
  params: Promise<{
    id: string
  }>
}

export default function StudentAssignmentDetailPage({ params }: StudentAssignmentDetailPageProps) {
  const { id: assignmentId } = use(params)
  const [assignmentData, { isLoading }] = useQuery(getStudentAssignmentDetail, assignmentId)
  const { handleSubmit } = useSubmitAssignment()
  const questionsCardRef = useRef<HTMLDivElement>(null)
  const [answers, setAnswers] = useState<{ questionId: string; answer: unknown }[]>([])

  // Use autosave hook (must be called at top level)
  useSubmissionAutosave({
    submissionId: assignmentData?.submission?.id || "",
    assignmentId,
    answers,
    onError: (error) => {
      console.error("Autosave error:", error)
    },
  })

  // Load saved answers from submission when data is loaded
  useEffect(() => {
    if (assignmentData?.submission?.answers && assignmentData.submission.answers.length > 0) {
      // Map submission answers to component format
      // Note: submission.answers has questionId (as returned from query), not assignmentQuestionId
      const loadedAnswers = assignmentData.submission.answers.map((ans) => ({
        questionId: ans.questionId,
        answer: ans.answer,
      }))
      setAnswers(loadedAnswers)
    }
  }, [assignmentData?.submission?.id])

  if (isLoading || !assignmentData) {
    return <div>Loading...</div>
  }

  // Allow doing assignment if canAccess is true AND submission status is NOT_SUBMITTED
  const canDoAssignment =
    assignmentData.canAccess && assignmentData.submission?.status === SubmissionStatus.NOT_SUBMITTED

  const onSubmit = async (notes: string) => {
    // Get answers and files from the questions card
    const windowObj = window as {
      getAnswers?: () => { questionId: string; answer: unknown }[]
      getFiles?: () => { questionId: string; files: File[] }[]
    }
    const answers = windowObj.getAnswers?.() || []

    await handleSubmit(assignmentId, answers, notes)
  }

  return (
    <div className="space-y-6">
      <FormHeaderBase
        showBackButton={false}
        showBackButtonText={true}
        backButtonText="Quay lại danh sách"
      />

      <div className="grid grid-cols-12 gap-6 mx-6">
        <div className="col-span-8 space-y-6">
          <div className="bg-background rounded-[22px] p-6 border border-border">
            <AssignmentInfoCard
              assignmentName={assignmentData.title}
              instructions={assignmentData.instructions}
              duration={assignmentData.duration}
              courseName={assignmentData.courseName}
              submissionStatus={assignmentData.submission?.status}
            />
          </div>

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
        </div>

        <div className="col-span-4 space-y-6">
          <StudentAssignmentStatusCard
            submission={assignmentData.submission}
            maxScore={assignmentData.maxScore}
          />

          <PromptCard
            title="Cần giúp đỡ?"
            description="Nếu bạn có câu hỏi về yêu cầu, hãy kiểm tra bảng thảo luận của khóa học hoặc liên hệ với giáo viên trực tiếp."
            buttonLabel="Mở diễn đàn Q&A"
          />
        </div>
      </div>
    </div>
  )
}
