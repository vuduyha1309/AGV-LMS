import initStudentSubmission from "@/app/(dashboard)/data/mutations/submission/init-student-submission.mutation"
import { STUDENT_ROUTES } from "@/lib/constants"
import { useMutation } from "@blitzjs/rpc"
import { SubmissionStatus } from "@prisma/client"
import { Route } from "next"
import { useRouter } from "next/navigation"

export function useStudentAssignmentActions() {
  const router = useRouter()
  const [initSubmission] = useMutation(initStudentSubmission)

  const handleViewAssignment = async (
    assignmentId: string,
    submissionStatus: SubmissionStatus | null,
    lessonId?: string
  ) => {
    try {
      // If no submission exists, create one first
      if (
        !submissionStatus ||
        submissionStatus === SubmissionStatus.NOT_ASSIGNED ||
        submissionStatus === SubmissionStatus.NOT_SUBMITTED
      ) {
        // Initialize submission in database
        await initSubmission({ assignmentId, lessonId })
      }

      const url = `${STUDENT_ROUTES.ASSIGNMENT.VIEW(assignmentId)}${
        lessonId ? `?lessonId=${encodeURIComponent(lessonId)}` : ""
      }`
      router.push(url as Route)
    } catch (error) {
      console.error(error)
      // Still navigate even if there's an error
      const url = `${STUDENT_ROUTES.ASSIGNMENT.VIEW(assignmentId)}${
        lessonId ? `?lessonId=${encodeURIComponent(lessonId)}` : ""
      }`
      router.push(url as Route)
    }
  }

  return { handleViewAssignment }
}
