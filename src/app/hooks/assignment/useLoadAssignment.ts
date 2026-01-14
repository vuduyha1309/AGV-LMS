"use client"

import getAssignmentByIdQuery from "@/app/(dashboard)/data/queries/get-assignment-by-id.query"
import type { FormData, Question } from "@/app/hooks/assignment/useCreateAssignmentForm"
import { useQuery } from "@blitzjs/rpc"
import type { Assignment } from "@prisma/client"
import { useEffect, useRef } from "react"

interface UseLoadAssignmentProps {
  assignmentId: string | null
  setFormData: (data: FormData) => void
}

export function useLoadAssignment({ assignmentId, setFormData }: UseLoadAssignmentProps) {
  const loadedRef = useRef(false)

  const [assignment] = useQuery(
    getAssignmentByIdQuery,
    { id: assignmentId || "" },
    {
      enabled: !!assignmentId,
    }
  )

  useEffect(() => {
    if (!loadedRef.current && assignment) {
      loadedRef.current = true
      const data = assignment as Assignment
      setFormData({
        title: data.title || "",
        description: data.description || "",
        instructions: data.instructions || "",
        duration: data.duration || 60,
        maxScore: data.maxScore || 100,
        assignmentStatus: data.assignmentStatus,
        tags: (data.tags as string[]) || [],
        questions: "questions" in data ? (data.questions as Question[]) : [],
        canSubmitLate: data.canSubmitLate || false,
        shouldRequireFileUpload: data.shouldRequireFileUpload || true,
      })
    }
  }, [assignment, setFormData])
}
