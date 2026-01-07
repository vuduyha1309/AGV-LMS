import type { Assignment, AssignmentType } from "@prisma/client"
import { useState } from "react"

export type RubricItem = {
  id: string
  title: string
  description: string
  points: number
}

export type FormData = Pick<
  Assignment,
  | "title"
  | "courseId"
  | "description"
  | "deadline"
  | "maxScore"
  | "assignmentType"
  | "canSubmitLate"
  | "shouldRequireFileUpload"
> & {
  assignmentType: AssignmentType | null
  instructions: string
}

const INITIAL_FORM_DATA: FormData = {
  title: "",
  courseId: "",
  description: "",
  instructions: "",
  deadline: null,
  maxScore: 100,
  assignmentType: null,
  canSubmitLate: false,
  shouldRequireFileUpload: true,
}

export function useCreateAssignmentForm() {
  const [formData, setFormData] = useState<FormData>(INITIAL_FORM_DATA)
  const [rubricItems, setRubricItems] = useState<RubricItem[]>([])

  const handleFormChange = (key: keyof FormData, value: FormData[keyof FormData]) => {
    setFormData((prev) => ({ ...prev, [key]: value }))
  }

  const resetForm = () => {
    setFormData(INITIAL_FORM_DATA)
    setRubricItems([])
  }

  return {
    formData,
    rubricItems,
    setRubricItems,
    handleFormChange,
    resetForm,
  }
}
