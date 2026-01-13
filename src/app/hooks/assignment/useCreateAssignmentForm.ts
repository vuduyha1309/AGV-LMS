import { AssignmentStatus } from "@prisma/client"
import { useState } from "react"

export interface QuestionContent {
  type: "multiple_choice" | "fill_in_blank"
  options?: string[]
  text?: string
}

export interface Question {
  question: string
  content?: QuestionContent
  answer?: string | string[] | Record<string, string>
}

export interface FormData {
  title: string
  description?: string
  instructions?: string
  duration?: number
  maxScore: number
  assignmentStatus: AssignmentStatus
  tags?: string[]
  questions?: Question[]
  assignmentType?: string
  canSubmitLate?: boolean
  shouldRequireFileUpload?: boolean
}

export interface RubricItem {
  id: string
  title: string
  description: string
  points: number
}

export interface AssignmentFileInput {
  fileName: string
  objectKey: string
  fileSize: number
  fileType: string
}

interface UseCreateAssignmentFormReturn {
  formData: FormData
  rubricItems: RubricItem[]
  files: AssignmentFileInput[]
  handleFormChange: (key: keyof FormData, value: FormData[keyof FormData]) => void
  handleAddRubricItem: (item: RubricItem) => void
  handleRemoveRubricItem: (id: string) => void
  handleUpdateRubricItem: (id: string, item: RubricItem) => void
  handleAddQuestion: (question: Question) => void
  handleRemoveQuestion: (index: number) => void
  handleUpdateQuestion: (index: number, question: Question) => void
  handleAddFile: (file: AssignmentFileInput) => void
  handleRemoveFile: (index: number) => void
  resetForm: () => void
}

const defaultFormData: FormData = {
  title: "",
  description: "",
  instructions: "",
  duration: 60,
  maxScore: 100,
  assignmentStatus: AssignmentStatus.DRAFT,
  tags: [],
  questions: [],
  canSubmitLate: false,
  shouldRequireFileUpload: true,
}

export function useCreateAssignmentForm(onFormChange?: () => void): UseCreateAssignmentFormReturn {
  const [formData, setFormData] = useState<FormData>(defaultFormData)
  const [rubricItems, setRubricItems] = useState<RubricItem[]>([])
  const [files, setFiles] = useState<AssignmentFileInput[]>([])

  const handleFormChange = (key: keyof FormData, value: FormData[keyof FormData]) => {
    setFormData((prev) => ({
      ...prev,
      [key]: value,
    }))
    onFormChange?.()
  }

  const handleAddRubricItem = (item: RubricItem) => {
    setRubricItems((prev) => [...prev, item])
  }

  const handleRemoveRubricItem = (id: string) => {
    setRubricItems((prev) => prev.filter((item) => item.id !== id))
  }

  const handleUpdateRubricItem = (id: string, item: RubricItem) => {
    setRubricItems((prev) => prev.map((rubric) => (rubric.id === id ? item : rubric)))
  }

  const handleAddQuestion = (question: Question) => {
    setFormData((prev) => ({
      ...prev,
      questions: [...(prev.questions || []), question],
    }))
  }

  const handleRemoveQuestion = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      questions: prev.questions?.filter((_, i) => i !== index) || [],
    }))
  }

  const handleUpdateQuestion = (index: number, question: Question) => {
    setFormData((prev) => ({
      ...prev,
      questions: prev.questions?.map((q, i) => (i === index ? question : q)) || [],
    }))
  }

  const handleAddFile = (file: AssignmentFileInput) => {
    setFiles((prev) => [...prev, file])
  }

  const handleRemoveFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index))
  }

  const resetForm = () => {
    setFormData(defaultFormData)
    setRubricItems([])
    setFiles([])
  }

  return {
    formData,
    rubricItems,
    files,
    handleFormChange,
    handleAddRubricItem,
    handleRemoveRubricItem,
    handleUpdateRubricItem,
    handleAddQuestion,
    handleRemoveQuestion,
    handleUpdateQuestion,
    handleAddFile,
    handleRemoveFile,
    resetForm,
  }
}
