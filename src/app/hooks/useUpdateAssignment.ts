import updateAssignmentMutation from "@/app/(dashboard)/data/mutations/update-assignment.mutation"
import getAssignmentDetail, {
  type AssignmentDetail,
} from "@/app/(dashboard)/data/queries/assigment/get-assignment-detail.query"
import getTeacherCoursesQuery from "@/app/(dashboard)/data/queries/assigment/get-teacher-courses-for-assignment.query"
import { formatDateToISOString } from "@/lib/helpers"
import { useMutation, useQuery } from "@blitzjs/rpc"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

interface FormData {
  title: string
  courseId: string
  dueDate: Date | null
  instructions: string
}

interface UseUpdateAssignmentMutationReturn {
  assignmentId: string
  assignmentData: AssignmentDetail | undefined
  isLoadingAssignment: boolean
  courses: Awaited<ReturnType<typeof getTeacherCoursesQuery>> | undefined
  isLoadingCourses: boolean
  formData: FormData
  isSubmitting: boolean
  onTitleChange: (value: string) => void
  onCourseChange: (value: string) => void
  onDueDateChange: (value: Date | null) => void
  onInstructionsChange: (value: string) => void
  handleSave: () => Promise<void>
}

export function useUpdateAssignmentMutation(
  assignmentId: string
): UseUpdateAssignmentMutationReturn {
  const router = useRouter()
  const [assignmentData, { isLoading: isLoadingAssignment }] = useQuery(
    getAssignmentDetail,
    assignmentId
  )
  const [courses, { isLoading: isLoadingCourses }] = useQuery(getTeacherCoursesQuery, null)
  const [updateAssignment] = useMutation(updateAssignmentMutation)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const [formData, setFormData] = useState<FormData>({
    title: "",
    courseId: "",
    dueDate: null,
    instructions: "",
  })

  useEffect(() => {
    if (assignmentData) {
      setFormData({
        title: assignmentData.assignmentName || "",
        courseId: assignmentData.courseId || "",
        dueDate: assignmentData.deadline || null,
        instructions: assignmentData.instructions || "",
      })
    }
  }, [assignmentData])

  const handleSave = async () => {
    setIsSubmitting(true)
    try {
      const result = await updateAssignment({
        id: assignmentId,
        ...(formData.title && { title: formData.title }),
        ...(formData.courseId && { courseId: formData.courseId }),
        ...(formData.instructions !== undefined && { instructions: formData.instructions }),
        ...(formData.dueDate !== undefined && {
          deadline: formData.dueDate ? formatDateToISOString(formData.dueDate) : undefined,
        }),
      })

      if (result) {
        router.push(`/teacher/assignment/${assignmentId}`)
      }
    } catch (error) {
      console.error("Failed to save assignment:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return {
    assignmentId,
    assignmentData,
    isLoadingAssignment,
    courses,
    isLoadingCourses,
    formData,
    isSubmitting,
    onTitleChange: (value) => setFormData({ ...formData, title: value }),
    onCourseChange: (value) => setFormData({ ...formData, courseId: value }),
    onDueDateChange: (value) => setFormData({ ...formData, dueDate: value }),
    onInstructionsChange: (value) => setFormData({ ...formData, instructions: value }),
    handleSave,
  }
}
