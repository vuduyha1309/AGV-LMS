import getAssignmentByIdQuery from "@/app/(dashboard)/data/queries/assigment/get-assignment-by-id.query"
import { QUESTION_TYPE } from "@/lib/constants"
import { ASSIGNMENT_DEFAULTS } from "@/lib/constants/assignment.constants"
import type { AssignmentFileInput, FormData, RubricItem } from "@/lib/types/assignment.types"
import { useQuery } from "@blitzjs/rpc"
import type { Assignment, AssignmentFile, AssignmentQuestion } from "@prisma/client"
import { useEffect, useRef } from "react"

interface UseLoadAssignmentProps {
  assignmentId: string | null
  setFormData: (data: FormData) => void
}

export function useLoadAssignment({ assignmentId, setFormData }: UseLoadAssignmentProps) {
  const loadedRef = useRef<Set<string>>(new Set())

  const [assignment, { refetch }] = useQuery(
    getAssignmentByIdQuery,
    { id: assignmentId || "" },
    {
      enabled: !!assignmentId,
      staleTime: 0,
      gcTime: 0,
    }
  )

  useEffect(() => {
    if (assignmentId && !loadedRef.current.has(assignmentId)) {
      refetch()
    }
  }, [assignmentId, refetch])

  useEffect(() => {
    if (assignment && assignmentId && !loadedRef.current.has(assignmentId)) {
      loadedRef.current.add(assignmentId)
      const data = assignment as Assignment & {
        AssignmentQuestion?: AssignmentQuestion[]
        attachments?: AssignmentFile[]
      }

      const questions = (data.AssignmentQuestion || []).map((q: AssignmentQuestion) => {
        const content = q.content as Record<string, unknown> | null
        const type = content?.type
        const options = (content?.options as string[]) || []

        // Extract answer and reconstruct with index for single choice
        const answerObj = q.answer as Record<string, unknown> | null
        let extractedAnswer: string | string[] | null = null

        if (answerObj?.value !== undefined) {
          if (type === QUESTION_TYPE.SINGLE_CHOICE) {
            const answerValue = answerObj.value as string
            const answerIndex = options.indexOf(answerValue)
            extractedAnswer = {
              value: answerValue,
              index: answerIndex >= 0 ? answerIndex : 0,
            } as unknown as string
          } else {
            extractedAnswer = answerObj.value as string
          }
        } else if (answerObj?.values !== undefined) {
          extractedAnswer = answerObj.values as string[]
        }

        return {
          id: q.id,
          question: q.question || "",
          content: {
            type,
            options,
          } as {
            type: typeof QUESTION_TYPE.SINGLE_CHOICE | typeof QUESTION_TYPE.FILL_BLANK
            options: string[]
          },
          answer: extractedAnswer,
          order: q.order || 0,
          shouldRequireFileUpload: q.shouldRequireFileUpload ?? false,
        }
      })

      const isDefaultTitle =
        data.title === ASSIGNMENT_DEFAULTS.TITLE ||
        data.title?.startsWith(`${ASSIGNMENT_DEFAULTS.TITLE} `)
      const displayTitle = isDefaultTitle ? "" : data.title || ""

      setFormData({
        title: displayTitle,
        description: data.description || "",
        instructions: data.instructions || "",
        duration: data.duration || ASSIGNMENT_DEFAULTS.DURATION,
        maxScore: data.maxScore || ASSIGNMENT_DEFAULTS.MAX_SCORE,
        assignmentStatus: data.assignmentStatus,
        tags: (data.tags as string[]) || ASSIGNMENT_DEFAULTS.TAGS,
        questions: questions,
        rubric: (data.rubric as unknown as RubricItem[]) || [],
        shouldShuffleQuestions:
          data.shouldShuffleQuestions || ASSIGNMENT_DEFAULTS.SHOULD_SHUFFLE_QUESTIONS,
        attachments: (data.attachments || []).map((file: AssignmentFile) => ({
          id: file.id,
          fileName: file.fileName,
          objectKey: file.objectKey,
          fileSize: file.fileSize || 0,
          fileType: file.fileType || "",
        })) as AssignmentFileInput[],
      })
    }
  }, [assignment, assignmentId, setFormData])
}
