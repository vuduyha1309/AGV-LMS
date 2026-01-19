import type {
  AssignmentFileInput,
  BaseQuizQuestion,
  FormData,
  Question,
  RubricItem,
} from "@/lib/types/assignment.types"
import { AssignmentStatus } from "@prisma/client"
import { ASSIGNMENT_DEFAULTS } from "@/lib/constants/assignment.constants"
import { useState } from "react"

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
  setFormData: (data: FormData) => void
}

const defaultFormData: FormData = {
  title: "",
  description: "",
  instructions: "",
  duration: ASSIGNMENT_DEFAULTS.DURATION,
  maxScore: ASSIGNMENT_DEFAULTS.MAX_SCORE,
  assignmentStatus: AssignmentStatus.DRAFT,
  tags: [],
  questions: [],
  canSubmitLate: ASSIGNMENT_DEFAULTS.CAN_SUBMIT_LATE,
  shouldRequireFileUpload: ASSIGNMENT_DEFAULTS.SHOULD_REQUIRE_FILE_UPLOAD,
  shouldShuffleQuestions: ASSIGNMENT_DEFAULTS.SHOULD_SHUFFLE_QUESTIONS,
}

export function useCreateAssignmentForm(onFormChange?: () => void): UseCreateAssignmentFormReturn {
  const [formData, setFormDataState] = useState<FormData>(defaultFormData)
  const [rubricItems, setRubricItems] = useState<RubricItem[]>([])
  const [files, setFiles] = useState<AssignmentFileInput[]>([])

  const setFormData = (data: FormData) => {
    setFormDataState(data)
  }

  const handleFormChange = (key: keyof FormData, value: FormData[keyof FormData]) => {
    setFormDataState((prev) => ({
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
    setFormDataState((prev) => ({
      ...prev,
      questions: [...(prev.questions || []), question as BaseQuizQuestion],
    }))
  }

  const handleRemoveQuestion = (index: number) => {
    setFormDataState((prev) => ({
      ...prev,
      questions: prev.questions?.filter((_, i) => i !== index) || [],
    }))
  }

  const handleUpdateQuestion = (index: number, question: Question) => {
    setFormDataState((prev) => ({
      ...prev,
      questions:
        prev.questions?.map((q, i) => (i === index ? (question as BaseQuizQuestion) : q)) || [],
    }))
  }

  const handleAddFile = (file: AssignmentFileInput) => {
    setFiles((prev) => [...prev, file])
  }

  const handleRemoveFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index))
  }

  const resetForm = () => {
    setFormDataState(defaultFormData)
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
    setFormData,
  }
}
