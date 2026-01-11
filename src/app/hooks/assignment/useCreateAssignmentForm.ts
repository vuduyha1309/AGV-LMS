import { ASSIGNMENT_TYPE_OPTIONS } from "@/lib/constants"
import type { AssignmentQuestion } from "@/lib/types/assignment.types"
import { AssignmentStatus, type AssignmentFile, type AssignmentType } from "@prisma/client"
import { useState } from "react"

export type RubricItem = {
  id: string
  title: string
  description: string
  points: number
}

export type AssignmentFileInput = Pick<
  AssignmentFile,
  "id" | "fileName" | "fileSize" | "fileType"
> & {
  file: File
}

export type FormData = {
  title: string
  description: string
  instructions: string
  duration: number
  maxScore: number
  assignmentType: AssignmentType
  assignmentStatus: AssignmentStatus
  canSubmitLate: boolean
  shouldRequireFileUpload: boolean
  tags?: string[]
  questions?: AssignmentQuestion[]
  rubric?: RubricItem[]
  attachments?: AssignmentFileInput[]
}

const INITIAL_FORM_DATA: FormData = {
  title: "",
  description: "",
  instructions: "",
  duration: 60,
  maxScore: 100,
  assignmentType: Object.keys(ASSIGNMENT_TYPE_OPTIONS)[0] as AssignmentType,
  assignmentStatus: AssignmentStatus.DRAFT,
  canSubmitLate: false,
  shouldRequireFileUpload: true,
  tags: [],
  questions: [],
  rubric: [],
  attachments: [],
}

export function useCreateAssignmentForm(onResetCallback?: () => void) {
  const [formData, setFormData] = useState<FormData>(INITIAL_FORM_DATA)
  const [rubricItems, setRubricItems] = useState<RubricItem[]>([])
  const [files, setFiles] = useState<AssignmentFileInput[]>([])

  const handleFormChange = (key: keyof FormData, value: FormData[keyof FormData]) => {
    setFormData((prev) => ({ ...prev, [key]: value }))
  }

  const resetForm = () => {
    setFormData(INITIAL_FORM_DATA)
    setRubricItems([])
    setFiles([])
    onResetCallback?.()
  }

  return {
    formData,
    rubricItems,
    setRubricItems,
    files,
    setFiles,
    handleFormChange,
    resetForm,
  }
}
