import initStudentSubmission from "@/app/(dashboard)/data/mutations/submission/init-student-submission.mutation"
import getStudentAssignmentDetail, {
  type StudentSubmissionAnswer,
} from "@/app/(dashboard)/data/queries/assigment/get-student-assignment-detail.query"
import { useSubmissionAutosave } from "@/lib/hooks/assignment/useSubmissionAutosave"
import { useSubmitAssignment } from "@/lib/hooks/assignment/useSubmitAssignment"
import { useMutation, useQuery } from "@blitzjs/rpc"
import { SubmissionStatus } from "@prisma/client"
import { useEffect, useRef, useState } from "react"

export type AnswerType = {
  questionId: string
  answer: unknown
  files?: Array<{
    fileName: string
    objectKey: string
    fileSize?: number | null
    fileType?: string | null
  }>
}

export function useStudentAssignment(assignmentId: string, lessonId?: string) {
  const [assignmentData, { isLoading, refetch }] = useQuery(
    getStudentAssignmentDetail,
    {
      assignmentId,
      lessonId,
    },
    {
      refetchOnWindowFocus: false,
    }
  )

  const [initSubmission] = useMutation(initStudentSubmission)
  // Use undefined as the default for React optional props
  const [submissionId, setSubmissionId] = useState<string | undefined>(undefined)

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
  const [isSubmitted, setIsSubmitted] = useState(false)

  // Initialize submission on page load if it doesn't exist
  useEffect(() => {
    const ensureSubmissionExists = async () => {
      try {
        if (assignmentData?.submission?.id) {
          setSubmissionId(assignmentData.submission.id)
        } else if (assignmentData && !assignmentData.submission) {
          // Create a submission if one doesn't exist
          const submission = await initSubmission({
            assignmentId,
            lessonId,
          })
          setSubmissionId(submission.id)
          // Refetch the query to get submission data (including submittedAt for timer)
          await refetch()
        }
      } catch (error) {
        console.error("Error initializing submission:", error)
      }
    }

    if (assignmentData) {
      ensureSubmissionExists()
    }
  }, [assignmentData, assignmentId, lessonId, initSubmission, refetch])

  useSubmissionAutosave({
    submissionId: submissionId || assignmentData?.submission?.id || "",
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
      // Load full answers including files from API
      setAnswers(
        assignmentData.submission.answers.map((ans: StudentSubmissionAnswer) => ({
          questionId: ans.questionId,
          answer: ans.answer,
          // Preserve files so they're available when reloading
          ...(ans.files && { files: ans.files }),
        }))
      )
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [assignmentData?.submission?.id])

  const canDoAssignment =
    !isSubmitted &&
    !!assignmentData?.canAccess &&
    assignmentData?.submission?.status === SubmissionStatus.NOT_SUBMITTED

  const onSubmit = async (notes: string, isAutoSubmit = false) => {
    const windowObj = window as Window & {
      getAnswers?: () => AnswerType[]
      getFiles?: () => { questionId: string; files: File[] }[]
    }

    const answersFromWindow: AnswerType[] = windowObj.getAnswers?.() || []

    // Update UI immediately for auto-submit to show status change right away
    if (isAutoSubmit) {
      setIsSubmitted(true)
    }

    await handleSubmit(assignmentId, answersFromWindow, notes, lessonId, isAutoSubmit)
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
    submissionId,
  }
}
