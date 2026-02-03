import getStudentAssignmentDetail, {
  type StudentSubmissionAnswer,
} from "@/app/(dashboard)/data/queries/assigment/get-student-assignment-detail.query"
import { useSubmissionAutosave } from "@/lib/hooks/assignment/useSubmissionAutosave"
import { useSubmitAssignment } from "@/lib/hooks/assignment/useSubmitAssignment"
import { useQuery } from "@blitzjs/rpc"
import { SubmissionStatus } from "@prisma/client"
import { useEffect, useRef, useState } from "react"

export type AnswerType = { questionId: string; answer: unknown }

export function useStudentAssignment(assignmentId: string, lessonId?: string) {
  const [assignmentData, { isLoading }] = useQuery(
    getStudentAssignmentDetail,
    {
      assignmentId,
      lessonId,
    },
    {
      refetchOnWindowFocus: false,
    }
  )

  const {
    handleSubmit,
    showErrorDialog,
    setShowErrorDialog,
    errorMessage,
    showSuccessDialog,
    setShowSuccessDialog,
    successMessage,
  } = useSubmitAssignment()

  const questionsCardRef = useRef<HTMLDivElement>(null)
  const [answers, setAnswers] = useState<AnswerType[]>([])

  useSubmissionAutosave({
    submissionId: assignmentData?.submission?.id || "",
    assignmentId,
    answers,
    onError: (error) => {
      console.error(error)
    },
    onSuccess: () => {
      // Don't refetch to avoid reshuffling questions
      // The answers state is already updated locally
    },
  })

  useEffect(() => {
    if (assignmentData?.submission?.answers && assignmentData.submission.answers.length > 0) {
      const loadedAnswers = assignmentData.submission.answers.map(
        (ans: StudentSubmissionAnswer) => ({
          questionId: ans.questionId,
          answer: ans.answer,
        })
      )
      setAnswers(loadedAnswers)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [assignmentData?.submission?.id])

  const canDoAssignment =
    !!assignmentData?.canAccess &&
    assignmentData?.submission?.status === SubmissionStatus.NOT_SUBMITTED

  const onSubmit = async (notes: string) => {
    const windowObj = window as Window & {
      getAnswers?: () => AnswerType[]
      getFiles?: () => { questionId: string; files: File[] }[]
    }

    const answersFromWindow: AnswerType[] = windowObj.getAnswers?.() || []

    await handleSubmit(assignmentId, answersFromWindow, notes, lessonId)
  }

  return {
    assignmentData,
    isLoading,
    questionsCardRef,
    answers,
    setAnswers,
    canDoAssignment,
    onSubmit,
    showErrorDialog,
    setShowErrorDialog,
    errorMessage,
    showSuccessDialog,
    setShowSuccessDialog,
    successMessage,
  }
}
