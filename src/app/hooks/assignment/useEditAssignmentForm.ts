"use client"

import getAssignmentDetail from "@/app/(dashboard)/data/queries/assigment/get-assignment-detail.query"
import type { FormData, RubricItem } from "@/lib/types/assignment.types"
import { useQuery } from "@blitzjs/rpc"
import { AssignmentStatus } from "@prisma/client"
import { useCallback, useEffect, useRef, useState } from "react"

interface UseEditAssignmentFormProps {
  assignmentId: string
}

interface UseEditAssignmentFormReturn {
  formData: FormData | null
  handleFormChange: (key: keyof FormData, value: FormData[keyof FormData]) => void
  setFormData: (data: FormData) => void
  isLoading: boolean
}

export function useEditAssignmentForm({
  assignmentId,
}: UseEditAssignmentFormProps): UseEditAssignmentFormReturn {
  const [formData, setFormData] = useState<FormData | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const loadedRef = useRef(false)
  const [data] = useQuery(getAssignmentDetail, assignmentId)

  useEffect(() => {
    if (data && !loadedRef.current) {
      setFormData({
        title: data.assignmentName || "",
        description: data.description || "",
        instructions: data.instructions || "",
        duration: data.duration || 60,
        maxScore: data.maxScore || 100,
        assignmentStatus: AssignmentStatus.DRAFT,
        tags: (data.tags as string[]) || [],
        questions: [],
        canSubmitLate: false,
        shouldRequireFileUpload: true,
        rubric: Array.isArray(data.rubric) ? (data.rubric as unknown as RubricItem[]) : [],
      })
      loadedRef.current = true
      setIsLoading(false)
    }
  }, [data])

  const handleFormChange = useCallback((key: keyof FormData, value: FormData[keyof FormData]) => {
    setFormData((prev) => {
      if (!prev) return null
      return {
        ...prev,
        [key]: value,
      }
    })
  }, [])

  return {
    formData,
    handleFormChange,
    setFormData,
    isLoading,
  }
}
