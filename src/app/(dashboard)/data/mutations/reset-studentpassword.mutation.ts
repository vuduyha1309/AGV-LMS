import { ResetPasswordSchema } from "@/students/students.schemas"
import { SecurePassword } from "@blitzjs/auth/secure-password"
import { resolver } from "@blitzjs/rpc"
import { EntityType, LogAction, UserRole } from "@prisma/client"
import db from "db"
import { sendStudentNewPassword } from "mailers/sendStudentPassword"

export default resolver.pipe(
  resolver.zod(ResetPasswordSchema),
  resolver.authorize(UserRole.TEACHER),
  async ({ studentId }, ctx) => {
    const teacherId = ctx.session.userId

    // 1. Find student information and a list of courses they are taking.
    const student = await db.user.findUnique({
      where: { id: studentId },
      include: {
        enrollments: {
          include: { course: true },
        },
      },
    })

    if (!student) {
      throw new Error("Không tìm thấy sinh viên này trong hệ thống.")
    }

    // 2. CHECK RIGHTS

    const isCreator = student.creatorId === teacherId

    const isInstructor = student.enrollments.some((e) => e.course.teacherId === teacherId)

    if (!isCreator && !isInstructor) {
      throw new Error(
        "Bạn không có quyền reset mật khẩu cho sinh viên này (Không phải sinh viên do bạn thêm hoặc đang giảng dạy)."
      )
    }

    // 3. Create password
    const newPassword = Math.random().toString(36).slice(-8)
    const hashedPassword = await SecurePassword.hash(newPassword)

    // 4. Update DB
    await db.user.update({
      where: { id: studentId },
      data: { hashedPassword },
    })

    // 5. Send Email
    await sendStudentNewPassword({
      to: student.email,
      name: student.name || "Sinh viên",
      newPass: newPassword,
    })

    // 6. Log Activity
    await db.systemActivityLog.create({
      data: {
        actorId: teacherId,
        action: LogAction.UPDATE,
        entityType: EntityType.USER,
        entityId: studentId,
        metadata: {
          action: "RESET_PASSWORD",
          studentEmail: student.email,
          reason: isCreator ? "Quyền người tạo (Creator)" : "Quyền giảng viên (Instructor)",
          description: `Đã cấp lại mật khẩu cho ${student.email}`,
        },
      },
    })

    return newPassword
  }
)
