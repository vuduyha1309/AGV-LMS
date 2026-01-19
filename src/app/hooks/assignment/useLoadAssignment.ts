"use client"

import getAssignmentByIdQuery from "@/app/(dashboard)/data/queries/get-assignment-by-id.query"
import { QUESTION_TYPE } from "@/lib/constants"
import { ASSIGNMENT_DEFAULTS, ASSIGNMENT_LABELS } from "@/lib/constants/assignment.constants"
import type { FormData } from "@/lib/types/assignment.types"
import { useQuery } from "@blitzjs/rpc"
import type { Assignment, AssignmentQuestion } from "@prisma/client"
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
      const data = assignment as Assignment & { AssignmentQuestion?: AssignmentQuestion[] }

      const questions = (data.AssignmentQuestion || []).map((q: AssignmentQuestion) => ({
        id: q.id,
        question: q.question || "",
        content: q.content as {
          type: typeof QUESTION_TYPE.SINGLE_CHOICE | typeof QUESTION_TYPE.FILL_BLANK
          options: string[]
          body: string
        },
        answer: (q.answer as string | string[] | null) || null,
        order: q.order || 0,
      }))

      const isDefaultTitle =
        data.title === ASSIGNMENT_DEFAULTS.TITLE ||
        data.title?.startsWith(`${ASSIGNMENT_DEFAULTS.TITLE} `)
      const displayTitle = isDefaultTitle ? "" : data.title || ""

      const numberedQuestions = questions.map((q, index) => ({
        ...q,
        question: q.question || `${ASSIGNMENT_LABELS.QUESTION_PREFIX} ${index + 1}`,
      }))

      setFormData({
        title: displayTitle,
        description: data.description || "",
        instructions: data.instructions || "",
        duration: data.duration || ASSIGNMENT_DEFAULTS.DURATION,
        maxScore: data.maxScore || ASSIGNMENT_DEFAULTS.MAX_SCORE,
        assignmentStatus: data.assignmentStatus,
        tags: (data.tags as string[]) || ASSIGNMENT_DEFAULTS.TAGS,
        questions: numberedQuestions,
        canSubmitLate: data.canSubmitLate || ASSIGNMENT_DEFAULTS.CAN_SUBMIT_LATE,
        shouldRequireFileUpload:
          data.shouldRequireFileUpload || ASSIGNMENT_DEFAULTS.SHOULD_REQUIRE_FILE_UPLOAD,
        shouldShuffleQuestions:
          data.shouldShuffleQuestions || ASSIGNMENT_DEFAULTS.SHOULD_SHUFFLE_QUESTIONS,
      })
    }
  }, [assignment, assignmentId, setFormData])
}
