import resendVerificationMutation from "@/app/(dashboard)/data/mutations/students/resend-verification.mutation"
import resetPasswordMutation from "@/app/(dashboard)/data/mutations/students/reset-studentpassword.mutation"
import type { StudentListResult } from "@/app/(dashboard)/data/schema/students.schemas"
import { STUDENT_MESSAGES } from "@/lib/constants/student.constants"
import { useMutation } from "@blitzjs/rpc"
import { UserStatus } from "@prisma/client"
import { toast } from "sonner"

export const useStudentActions = (student: StudentListResult) => {
  const [resetPassword, { isPending: isResetting }] = useMutation(resetPasswordMutation)
  const [resendVerification, { isPending: isResending }] = useMutation(resendVerificationMutation)

  const isLoading = isResetting || isResending
  const canManage = student.isMyStudent || student.isCreatedByMe

  const handleEmailClick = async () => {
    if (!canManage) {
      toast.error(STUDENT_MESSAGES.NO_PERMISSION)
      return
    }

    if (student.status === UserStatus.PENDING) {
      if (confirm(STUDENT_MESSAGES.RESEND.CONFIRM(student.name || ""))) {
        try {
          await resendVerification({ studentId: student.id })
          toast.success(STUDENT_MESSAGES.RESEND.SUCCESS)
        } catch (error) {
          toast.error(STUDENT_MESSAGES.ERROR)
        }
      }
    } else {
      if (confirm(STUDENT_MESSAGES.RESET_PASSWORD.CONFIRM(student.name || ""))) {
        try {
          await resetPassword({ studentId: student.id })
          toast.success(STUDENT_MESSAGES.RESET_PASSWORD.SUCCESS)
        } catch (error) {
          toast.error(STUDENT_MESSAGES.ERROR)
        }
      }
    }
  }

  return {
    handleEmailClick,
    isLoading,
    canManage,
  }
}
