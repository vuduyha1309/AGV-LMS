import { resolver } from "@blitzjs/rpc"
import db from "db"
import { SecurePassword } from "@blitzjs/auth/secure-password"
import { ResetPasswordSchema } from "@/students/students.schemas"
import { UserRole, LogAction, EntityType } from "@prisma/client"
import { sendStudentNewPassword } from "mailers/sendStudentPassword"

export default resolver.pipe(
  resolver.zod(ResetPasswordSchema),
  resolver.authorize(UserRole.TEACHER),
  async ({ studentId }, ctx) => {
    const teacherId = ctx.session.userId

    // 1. Check
    const enrollment = await db.enrollment.findFirst({
      where: {
        studentId,
        course: { teacherId },
      },
      include: { student: true },
    })

    if (!enrollment || !enrollment.student) {
      throw new Error("Bạn không có quyền reset mật khẩu cho sinh viên này.")
    }

    // 2. Create password
    const newPassword = Math.random().toString(36).slice(-8)
    const hashedPassword = await SecurePassword.hash(newPassword)

    // 3. Update DB
    await db.user.update({
      where: { id: studentId },
      data: { hashedPassword },
    })

    // 4. Send Email
    await sendStudentNewPassword({
      to: enrollment.student.email,
      name: enrollment.student.name || "Sinh viên",
      newPass: newPassword,
    })

    await db.systemActivityLog.create({
      data: {
        actorId: teacherId,
        action: LogAction.UPDATE,
        entityType: EntityType.USER,
        entityId: studentId,
        metadata: {
          action: "RESET_PASSWORD",
          studentEmail: enrollment.student.email,
          description: `Đã cấp lại mật khẩu cho ${enrollment.student.email}`,
        },
      },
    })

    return newPassword
  }
)
