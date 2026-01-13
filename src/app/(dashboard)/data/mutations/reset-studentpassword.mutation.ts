import { resolver } from "@blitzjs/rpc"
import db from "db"
import { SecurePassword } from "@blitzjs/auth/secure-password"
import { ResetPasswordSchema } from "@/students/students.schemas"
import { UserRole } from "@prisma/client"
import { sendStudentNewPassword } from "mailers/sendStudentPassword"

export default resolver.pipe(
  resolver.zod(ResetPasswordSchema),
  resolver.authorize(UserRole.TEACHER),
  async ({ studentId }, ctx) => {
    const teacherId = ctx.session.userId

    // 1. Check quyền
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

    // 2. Tạo mật khẩu mới
    const newPassword = Math.random().toString(36).slice(-8)
    const hashedPassword = await SecurePassword.hash(newPassword)

    // 3. Update DB
    await db.user.update({
      where: { id: studentId },
      data: { hashedPassword },
    })

    // 4. Gửi Email thật 🚀
    // (Hàm này chạy async nhưng không cần await để trả về kết quả nhanh cho UI)
    await sendStudentNewPassword({
      to: enrollment.student.email,
      name: enrollment.student.name || "Sinh viên",
      newPass: newPassword,
    })

    return newPassword
  }
)
