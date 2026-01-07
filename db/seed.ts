import {
  CategoryType,
  CourseLevel,
  CourseStatus,
  LessonType,
  PrismaClient,
  UserRole,
} from "@prisma/client"
import { SecurePassword } from "@blitzjs/auth/secure-password.js"

const prisma = new PrismaClient()

async function main() {
  console.log("🌱 Starting seeding...")

  // 1. Xóa dữ liệu cũ để tránh trùng lặp
  await prisma.enrollment.deleteMany()
  await prisma.lesson.deleteMany()
  await prisma.module.deleteMany()
  await prisma.course.deleteMany()
  await prisma.user.deleteMany()

  const hashedPassword = await SecurePassword.hash("12345678")

  // 2. Tạo Giảng viên
  const teacher = await prisma.user.create({
    data: {
      email: "teacher@example.com",
      name: "Nguyen Van Teacher",
      role: UserRole.TEACHER,
      hashedPassword,
      bio: "Giảng viên có 10 năm kinh nghiệm trong ngành công nghệ.",
      image: "https://i.pravatar.cc/150?u=teacher",
    },
  })

  console.log(`👤 Teacher created: ${teacher.name}`)

  // 3. Tạo Khóa học chi tiết
  const course1 = await prisma.course.create({
    data: {
      title: "Fullstack Next.js 14 Ultimate Course",
      description: "Khóa học toàn diện về Next.js, Prisma, TailwindCSS và PostgreSQL.",
      imageUrl: "https://picsum.photos/seed/nextjs/800/600",
      price: 199.0,
      status: CourseStatus.PUBLISHED,
      categoryType: CategoryType.PROGRAMMING,
      level: CourseLevel.INTERMEDIATE,
      teacherId: teacher.id,
      modules: {
        create: [
          {
            title: "Chương 1: Giới thiệu & Cài đặt",
            position: 1,
            isPublished: true,
            lessons: {
              create: [
                {
                  title: "Cài đặt môi trường",
                  position: 1,
                  type: LessonType.VIDEO,
                  isPublished: true,
                  duration: 10,
                },
                {
                  title: "Cấu trúc thư mục",
                  position: 2,
                  type: LessonType.TEXT,
                  isPublished: true,
                },
              ],
            },
          },
        ],
      },
    },
  })

  // 4. Tạo danh sách Sinh viên và đăng ký học (Lấy từ file seeds cũ)
  const studentNames = [
    "Nguyễn Văn An",
    "Trần Thị Bích",
    "Lê Hoàng Nam",
    "Phạm Minh Tuấn",
    "Đỗ Thúy Hằng",
  ]

  for (const name of studentNames) {
    const student = await prisma.user.create({
      data: {
        email: `student_${Math.floor(Math.random() * 9999)}@gmail.com`,
        hashedPassword,
        role: UserRole.STUDENT,
        name: name,
        image: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name.replace(/ /g, "")}`,
      },
    })

    await prisma.enrollment.create({
      data: {
        studentId: student.id,
        courseId: course1.id,
        progress: Math.floor(Math.random() * 100),
        enrollmentDate: new Date(),
        lastActiveAt: new Date(),
      },
    })
  }

  console.log("✅ Seeding finished với đầy đủ Khóa học và Sinh viên.")
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
