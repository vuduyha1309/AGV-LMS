import type { AssignmentQuestion } from "@/lib/types/assignment.types"
import { AssignmentType } from "@prisma/client"
import { useEffect, useRef } from "react"

export function useQuestionsCache() {
  const questionsCache = useRef<Record<AssignmentType, AssignmentQuestion[]>>({
    [AssignmentType.FILL_IN_BLANK]: [],
    [AssignmentType.QUIZ]: [],
  })

  const previousAssignmentType = useRef<AssignmentType | null>(null)

  const cacheQuestions = (assignmentType: AssignmentType, questions: AssignmentQuestion[]) => {
    questionsCache.current[assignmentType] = questions
  }

  const getCachedQuestions = (assignmentType: AssignmentType) => {
    return questionsCache.current[assignmentType] || []
  }

  const updatePreviousType = (assignmentType: AssignmentType) => {
    previousAssignmentType.current = assignmentType
  }

  const clearCache = () => {
    questionsCache.current[AssignmentType.FILL_IN_BLANK] = []
    questionsCache.current[AssignmentType.QUIZ] = []
    previousAssignmentType.current = null
  }

  const useSyncCache = (
    assignmentType: AssignmentType,
    questions: AssignmentQuestion[],
    setQuestions: (questions: AssignmentQuestion[]) => void
  ) => {
    useEffect(() => {
      cacheQuestions(assignmentType, questions)
    }, [questions, assignmentType])

    useEffect(() => {
      const cachedQuestions = getCachedQuestions(assignmentType)
      if (cachedQuestions && cachedQuestions.length > 0) {
        setQuestions(cachedQuestions)
      } else if (
        previousAssignmentType.current &&
        previousAssignmentType.current !== assignmentType
      ) {
        setQuestions([])
      }

      updatePreviousType(assignmentType)
    }, [assignmentType])
  }

  return {
    cacheQuestions,
    getCachedQuestions,
    updatePreviousType,
    clearCache,
    useSyncCache,
    previousAssignmentType,
  }
}
