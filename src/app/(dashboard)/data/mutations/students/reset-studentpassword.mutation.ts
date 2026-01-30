import { ResetPasswordSchema } from "@/app/(dashboard)/data/schema/students.schemas"
import {
  CREATE_STUDENT_CONFIG,
  RESET_PASSWORD_MESSAGES,
  STUDENT_MESSAGES,
} from "@/lib/constants/student.constants"
import { logActivity } from "@/lib/helpers/activity-log"
import { SecurePassword } from "@blitzjs/auth/secure-password"
import { resolver } from "@blitzjs/rpc"
import { EntityType, LogAction, UserRole } from "@prisma/client"
import db from "db"
import { sendStudentNewPassword } from "mailers/send-student-password.mailer"

export default resolver.pipe(
  resolver.zod(ResetPasswordSchema),
  resolver.authorize(UserRole.TEACHER),
  async ({ studentId }, ctx) => {
    const teacherId = ctx.session.userId

    // 1. Find student
    const student = await db.user.findUnique({
      where: { id: studentId },
      include: {
        enrollments: {
          include: { course: true },
        },
      },
    })

    if (!student) {
      throw new Error(RESET_PASSWORD_MESSAGES.NOT_FOUND)
    }

    // 2. CHECK RIGHTS
    const isCreator = student.creatorId === teacherId
    const isInstructor = student.enrollments.some((e) => e.course.teacherId === teacherId)

    if (!isCreator && !isInstructor) {
      throw new Error(RESET_PASSWORD_MESSAGES.NO_PERMISSION)
    }

    // 3. Create password
    const newPassword = Math.random().toString(36).slice(-CREATE_STUDENT_CONFIG.PASSWORD_LENGTH)
    const hashedPassword = await SecurePassword.hash(newPassword)

    // 4. Update DB
    await db.user.update({
      where: { id: studentId },
      data: { hashedPassword },
    })

    // 5. Send Email
    await sendStudentNewPassword({
      to: student.email,
      name: student.name || STUDENT_MESSAGES.FALLBACK_NAME,
      newPass: newPassword,
    })

    // 6. Log Activity
    await logActivity({
      actorId: teacherId,
      action: LogAction.UPDATE,
      entityType: EntityType.USER,
      entityId: studentId,
      metadata: {
        action: RESET_PASSWORD_MESSAGES.LOG.ACTION,
        studentEmail: student.email,
        reason: isCreator
          ? RESET_PASSWORD_MESSAGES.LOG.REASON_CREATOR
          : RESET_PASSWORD_MESSAGES.LOG.REASON_INSTRUCTOR,
        description: RESET_PASSWORD_MESSAGES.LOG.DESCRIPTION(student.email),
      },
    })

    return newPassword
  }
)
