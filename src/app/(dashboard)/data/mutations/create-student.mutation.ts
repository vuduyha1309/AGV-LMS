import { resolver } from "@blitzjs/rpc"
import db from "db"
import { SecurePassword } from "@blitzjs/auth/secure-password"
import { CreateStudentSchema } from "@/students/students.schemas"
import { UserRole } from "@prisma/client"

const DEFAULT_PASSWORD_PREFIX = "Agv"

export default resolver.pipe(
  resolver.zod(CreateStudentSchema),
  resolver.authorize([UserRole.TEACHER, UserRole.ADMIN]),
  async ({ email }, ctx) => {
    const emailLower = email.toLowerCase().trim()
    const teacherId = ctx.session.userId

    // 1. Tìm khóa học mặc định của giáo viên (QUAN TRỌNG)
    const defaultCourse = await db.course.findFirst({
      where: { teacherId: teacherId },
      orderBy: { createdAt: "desc" },
    })

    if (!defaultCourse) {
      throw new Error("Giáo viên chưa có khóa học nào để thêm sinh viên vào.")
    }

    const existingUser = await db.user.findUnique({
      where: { email: emailLower },
    })

    if (existingUser) {
      throw new Error("Email này đã được sử dụng bởi tài khoản khác.")
    }

    const tempPassword = DEFAULT_PASSWORD_PREFIX + Math.random().toString(36).slice(-8)
    const hashedPassword = await SecurePassword.hash(tempPassword)

    // 2. Dùng Transaction để đảm bảo tạo cả User và Enrollment
    const result = await db.$transaction(async (prisma) => {
      // a. Tạo User
      const newUser = await prisma.user.create({
        data: {
          email: emailLower,
          name: emailLower.split("@")[0],
          hashedPassword,
          role: UserRole.STUDENT,
          image: `https://api.dicebear.com/7.x/avataaars/svg?seed=${emailLower}`,
        },
      })

      // b. TẠO GHI DANH (Code của bạn đang thiếu đoạn này 👇)
      await prisma.enrollment.create({
        data: {
          studentId: newUser.id,
          courseId: defaultCourse.id,
          enrollmentDate: new Date(), // <--- Ngày này sẽ hiện lên bảng
          progress: 0,
        },
      })

      return newUser
    })

    return result
  }
)
