import getAssignmentForEdit, {
  type AssignmentForEdit,
} from "@/app/(dashboard)/data/queries/assigment/get-assignment-for-edit.query"
import getTeacherCoursesQuery from "@/app/(dashboard)/data/queries/assigment/get-teacher-courses-for-assignment.query"
import type {
  AssignmentFileInput,
  FormData,
  RubricItem,
} from "@/app/hooks/assignment/useCreateAssignmentForm"
import { useQuery } from "@blitzjs/rpc"
import { useEffect, useState } from "react"

interface UseUpdateAssignmentFormReturn {
  assignmentId: string
  assignmentData: AssignmentForEdit | undefined
  isLoadingAssignment: boolean
  courses: Awaited<ReturnType<typeof getTeacherCoursesQuery>> | undefined
  isLoadingCourses: boolean
  formData: FormData
  rubricItems: RubricItem[]
  files: AssignmentFileInput[]
  setRubricItems: (items: RubricItem[]) => void
  setFiles: (files: AssignmentFileInput[]) => void
  handleFormChange: (key: keyof FormData, value: FormData[keyof FormData]) => void
  mounted: boolean
}

export function useUpdateAssignmentForm(assignmentId: string): UseUpdateAssignmentFormReturn {
  const [assignmentData, { isLoading: isLoadingAssignment }] = useQuery(
    getAssignmentForEdit,
    assignmentId
  )
  const [courses, { isLoading: isLoadingCourses }] = useQuery(getTeacherCoursesQuery, null)
  const [mounted, setMounted] = useState(false)

  const [formData, setFormData] = useState<FormData>({
    title: "",
    description: "",
    instructions: "",
    duration: 60,
    maxScore: 100,
    assignmentType: "FILL_IN_BLANK",
    assignmentStatus: "DRAFT",
    canSubmitLate: false,
    shouldRequireFileUpload: true,
    tags: [],
    questions: [],
    rubric: [],
    attachments: [],
  })

  const [rubricItems, setRubricItems] = useState<RubricItem[]>([])
  const [files, setFiles] = useState<AssignmentFileInput[]>([])

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (assignmentData) {
      const mappedQuestions = assignmentData.questions || []

      setFormData({
        title: assignmentData.title || "",
        description: assignmentData.description || "",
        instructions: assignmentData.instructions || "",
        duration: assignmentData.duration || 60,
        maxScore: assignmentData.maxScore || 100,
        assignmentType: assignmentData.assignmentType,
        assignmentStatus: assignmentData.assignmentStatus,
        canSubmitLate: assignmentData.canSubmitLate || false,
        shouldRequireFileUpload: assignmentData.shouldRequireFileUpload ?? true,
        tags: assignmentData.tags || [],
        questions: mappedQuestions,
        rubric:
          (Array.isArray(assignmentData.rubric)
            ? (assignmentData.rubric as unknown as RubricItem[])
            : []) || [],
      })

      if (Array.isArray(assignmentData.rubric)) {
        setRubricItems(assignmentData.rubric as unknown as RubricItem[])
      }

      if (assignmentData.files && Array.isArray(assignmentData.files)) {
        setFiles(
          assignmentData.files.map((file) => ({
            ...file,
            file: new File([], file.fileName, { type: file.fileType || undefined }),
          }))
        )
      }
    }
  }, [assignmentData])

  const handleFormChange = (key: keyof FormData, value: FormData[keyof FormData]) => {
    setFormData((prev) => ({ ...prev, [key]: value }))
  }

  return {
    assignmentId,
    assignmentData,
    isLoadingAssignment,
    courses,
    isLoadingCourses,
    formData,
    rubricItems,
    files,
    setRubricItems,
    setFiles,
    handleFormChange,
    mounted,
  }
}
