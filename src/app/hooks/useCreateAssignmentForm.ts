import { ASSIGNMENT_TYPE_OPTIONS } from "@/lib/constants"
import {
  AssignmentStatus,
  type Assignment,
  type AssignmentFile,
  type AssignmentType,
} from "@prisma/client"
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

export type FormData = Pick<
  Assignment,
  | "title"
  | "courseId"
  | "description"
  | "deadline"
  | "maxScore"
  | "assignmentType"
  | "assignmentStatus"
  | "canSubmitLate"
  | "shouldRequireFileUpload"
> & {
  assignmentType: AssignmentType
  instructions: string
  deadline: Date
  description: string
}

const INITIAL_FORM_DATA: FormData = {
  title: "",
  courseId: "",
  description: "",
  instructions: "",
  deadline: new Date(),
  maxScore: 100,
  assignmentType: Object.keys(ASSIGNMENT_TYPE_OPTIONS)[0] as AssignmentType,
  assignmentStatus: AssignmentStatus.DRAFT,
  canSubmitLate: false,
  shouldRequireFileUpload: true,
}

export function useCreateAssignmentForm() {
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
