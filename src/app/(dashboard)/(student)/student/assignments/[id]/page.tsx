"use client"

import {
  StudentAssignmentInfoCard,
  StudentAssignmentQuestionsCard,
  StudentAssignmentReviewCard,
  StudentAssignmentStatusCard,
  StudentAssignmentSubmissionCard,
} from "@/app/(dashboard)/components/assignment/detail"
import getStudentAssignmentDetail from "@/app/(dashboard)/data/queries/assigment/get-student-assignment-detail.query"
import { PromptCard } from "@/components/shared/component/PromptCard"
import { FormHeaderBase } from "@/components/shared/header/FormHeaderBase"
import { useSubmissionAutosave } from "@/lib/hooks/assignment/useSubmissionAutosave"
import { useSubmitAssignment } from "@/lib/hooks/assignment/useSubmitAssignment"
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

  useSubmissionAutosave({
    submissionId: assignmentData?.submission?.id || "",
    assignmentId,
    answers,
    onError: (error) => {
      console.error(error)
    },
  })

  useEffect(() => {
    if (assignmentData?.submission?.answers && assignmentData.submission.answers.length > 0) {
      const loadedAnswers = assignmentData.submission.answers.map((ans) => ({
        questionId: ans.questionId,
        answer: ans.answer,
      }))
      setAnswers(loadedAnswers)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
        <div className="col-span-8">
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

        <div className="col-span-4">
          <div className="bg-background rounded-[22px] p-6 border border-border">
            <StudentAssignmentStatusCard
              submission={assignmentData.submission}
              maxScore={assignmentData.maxScore}
            />
          </div>
        </div>
      </div>

      <div className="mx-6 space-y-6">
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
