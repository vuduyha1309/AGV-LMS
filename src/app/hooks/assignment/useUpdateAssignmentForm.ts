import getAssignmentForEdit, {
  type AssignmentForEdit,
} from "@/app/(dashboard)/data/queries/assigment/get-assignment-for-edit.query"
import getTeacherCoursesQuery from "@/app/(dashboard)/data/queries/assigment/get-teacher-courses-for-assignment.query"
import type {
  AssignmentFileInput,
  FormData,
  RubricItem,
} from "@/app/hooks/assignment/useCreateAssignmentForm"
import { DEFAULT_VALUES } from "@/lib/constants"
import { useQuery } from "@blitzjs/rpc"
import { AssignmentStatus, AssignmentType } from "@prisma/client"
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
    duration: DEFAULT_VALUES.DEFAULT_DURATION,
    maxScore: DEFAULT_VALUES.DEFAULT_MAX_SCORE,
    assignmentType: AssignmentType.FILL_IN_BLANK,
    assignmentStatus: AssignmentStatus.DRAFT,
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
        duration: assignmentData.duration || DEFAULT_VALUES.DEFAULT_DURATION,
        maxScore: assignmentData.maxScore || DEFAULT_VALUES.DEFAULT_MAX_SCORE,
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
