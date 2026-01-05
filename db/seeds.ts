import db from "db"
import { SecurePassword } from "@blitzjs/auth/secure-password"
import { UserRole } from "@prisma/client"

const seed = async () => {
  await db.enrollment.deleteMany()
  await db.course.deleteMany()
  await db.user.deleteMany()

  const hashedPassword = await SecurePassword.hash("12345678")

  const teacher = await db.user.create({
    data: {
      email: "teacher@gmail.com",
      hashedPassword,
      role: UserRole.TEACHER,
      name: "Thầy Giáo Demo",
    },
  })

  const course = await db.course.create({
    data: {
      title: "Lập trình Next.js Fullstack",
      description: "Khóa học demo.",
      teacherId: teacher.id,
      status: "PUBLISHED",
      price: 0,
    },
  })

  const names = ["Nguyễn Văn An", "Trần Thị Bích", "Lê Hoàng Nam", "Phạm Minh Tuấn", "Đỗ Thúy Hằng"]

  for (const name of names) {
    const student = await db.user.create({
      data: {
        email: `student_${Math.floor(Math.random() * 9999)}@gmail.com`,
        hashedPassword,
        role: UserRole.STUDENT,
        name: name,
        image: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name.replace(/ /g, "")}`,
      },
    })

    await db.enrollment.create({
      data: {
        studentId: student.id,
        courseId: course.id,
        progress: Math.floor(Math.random() * 100),
        enrollmentDate: new Date(),
        lastActiveAt: new Date(),
      },
    })
  }
}

export default seed
seed()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await db.$disconnect()
  })
