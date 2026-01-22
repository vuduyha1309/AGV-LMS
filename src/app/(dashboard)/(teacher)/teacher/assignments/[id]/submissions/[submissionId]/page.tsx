"use client"

import { GradingCard } from "@/app/(dashboard)/components/assignment/grading/GradingCard"
import { GradingReviewCard } from "@/app/(dashboard)/components/assignment/grading/GradingReviewCard"
import { StudentInfoCard } from "@/app/(dashboard)/components/assignment/grading/StudentInfoCard"
import getTeacherSubmissionDetail from "@/app/(dashboard)/data/queries/submission/get-teacher-submission-detail.query"
import { FormHeaderBase } from "@/app/components/shared/header/FormHeaderBase"
import { FORM_HEADER_ICONS } from "@/lib/constants"
import { useQuery } from "@blitzjs/rpc"
import { useRouter } from "next/navigation"
import { use, useEffect, useState } from "react"

interface GradingPageProps {
  params: Promise<{
    id: string
    submissionId: string
  }>
}

export default function GradingPage({ params }: GradingPageProps) {
  const { submissionId } = use(params)
  const router = useRouter()
  const [isMounted, setIsMounted] = useState(false)

  const [submission, { isLoading, error }] = useQuery(getTeacherSubmissionDetail, submissionId, {
    enabled: !!submissionId,
  })

  useEffect(() => {
    setIsMounted(true)
  }, [])

  const handleGoBack = () => {
    router.back()
  }

  if (!isMounted) {
    return null
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary-blue"></div>
          <p className="mt-4 text-gray-600">Đang tải...</p>
        </div>
      </div>
    )
  }

  if (error || !submission) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Không tìm thấy bài nộp</h2>
          <p className="text-gray-600 mb-4">Có lỗi khi tải dữ liệu</p>
          <button
            onClick={handleGoBack}
            className="px-4 py-2 bg-primary-blue text-white rounded-lg hover:bg-blue-700"
          >
            Quay lại
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <FormHeaderBase
        showBackButton={false}
        showBackButtonText={true}
        backButtonIcon={FORM_HEADER_ICONS.ARROW_LEFT}
        backButtonText="Quay lại"
        title="Chấm bài tập"
        description="Đánh giá bài làm của học sinh"
        onBack={handleGoBack}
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
          <GradingCard
            submissionId={submission.id}
            submissionStatus={submission.status}
            submissionScore={submission.score}
            submissionFeedback={submission.feedback}
            submissionGradedAt={submission.gradedAt}
            assignmentMaxScore={submission.assignment.maxScore}
          />
        </div>
      </div>
    </div>
  )
}
