import db from "db"
import { SecurePassword } from "@blitzjs/auth/secure-password"
import { UserRole } from "@prisma/client"

const seed = async () => {
  // 1. Clean up old data
  await db.enrollment.deleteMany()
  await db.lesson.deleteMany()
  await db.module.deleteMany()
  await db.course.deleteMany()
  await db.user.deleteMany()

  // 2. Create hashed password
  const hashedPassword = await SecurePassword.hash("12345678")

  // 3. Create Teacher
  const teacher = await db.user.create({
    data: {
      email: "teacher@gmail.com",
      hashedPassword,
      role: UserRole.TEACHER,
      name: "Teacher Demo",
      bio: "Giảng viên lập trình Fullstack",
    },
  })

  // 4. Create Course
  const course = await db.course.create({
    data: {
      title: "Next.js Fullstack (AGV)",
      description: "Khóa học đào tạo từ cơ bản đến nâng cao.",
      teacherId: teacher.id,
      price: 0,
      imageUrl: "https://i.ytimg.com/vi/b7NrCvUFPAI/maxresdefault.jpg",
    },
  })

  // 5. Create Student list
  const studentNames = [
    "Nguyen Van An",
    "Tran Thi Bich",
    "Le Hoang Nam",
    "Pham Minh Tuan",
    "Do Thuy Hang",
    "Vu Thanh Tung",
    "Ngo Bao Chau",
    "Ly Tieu Long",
    "Mai Phuong Thuy",
    "Bui Anh Tuan",
  ]

  // 6. Loop to create Students & Enrollments
  for (const name of studentNames) {
    // Create student
    const student = await db.user.create({
      data: {
        email: `student_${Math.floor(Math.random() * 10000)}@gmail.com`,
        hashedPassword,
        role: UserRole.STUDENT,
        name: name,
        image: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name.replace(/ /g, "")}`,
      },
    })

    const randomProgress = Math.floor(Math.random() * 101)
    const randomDate = new Date()
    randomDate.setDate(randomDate.getDate() - Math.floor(Math.random() * 30))

    // Create Enrollment using CORRECT fields from your schema
    await db.enrollment.create({
      data: {
        studentId: student.id,
        courseId: course.id,
        progress: randomProgress,
        enrollmentDate: new Date(2023, 9, 1),
        lastActiveAt: randomDate,
      },
    })
  }
}

export default seed
