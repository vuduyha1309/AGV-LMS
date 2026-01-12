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
// eslint-disable-next-line max-lines-per-function
async function main() {
  console.log("🌱 Starting seeding...")

  const hashedPassword = await SecurePassword.hash("12345678")

  const teacher = await prisma.user.upsert({
    where: { email: "teacher@example.com" },
    update: {
      hashedPassword: hashedPassword,
    },
    create: {
      email: "teacher@example.com",
      name: "Nguyen Van Teacher",
      role: UserRole.TEACHER,
      hashedPassword: hashedPassword,
      bio: "Giảng viên có 10 năm kinh nghiệm trong ngành công nghệ.",
      image: "https://i.pravatar.cc/150?u=teacher",
    },
  })

  console.log(`👤 Teacher created: ${teacher.name} (${teacher.id})`)

  const course1 = await prisma.course.create({
    data: {
      title: "Fullstack Next.js 14 Ultimate Course",
      description:
        "Khóa học toàn diện từ cơ bản đến nâng cao về Next.js, Prisma, TailwindCSS và PostgreSQL.",
      imageUrl: "https://picsum.photos/seed/nextjs/800/600",
      price: 199.0,
      duration: 240,
      maxStudents: 500,
      status: CourseStatus.PUBLISHED,
      categoryType: CategoryType.PROGRAMMING,
      level: CourseLevel.INTERMEDIATE,
      isAutoEnroll: true,
      hasCertificate: true,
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
          {
            title: "Chương 2: Routing & Server Actions",
            position: 2,
            isPublished: true,
            lessons: {
              create: [
                {
                  title: "App Router cơ bản",
                  position: 1,
                  type: LessonType.VIDEO,
                  isPublished: true,
                },
              ],
            },
          },
        ],
      },
    },
  })
  console.log(`📚 Course 1 created: ${course1.title}`)

  const course2 = await prisma.course.create({
    data: {
      title: "Figma Mastery: UI/UX Design",
      description:
        "Học cách thiết kế giao diện người dùng chuyên nghiệp với Figma. Tư duy màu sắc và Typography.",
      imageUrl: "https://picsum.photos/seed/figma/800/600",
      price: 0,
      duration: 60,
      maxStudents: 1000,
      status: CourseStatus.DRAFT,
      categoryType: CategoryType.DESIGN,
      level: CourseLevel.BEGINNER,
      teacherId: teacher.id,
      modules: {
        create: [
          {
            title: "Làm quen với Figma",
            position: 1,
            isPublished: false,
            lessons: {
              create: [
                {
                  title: "Công cụ cơ bản",
                  position: 1,
                  type: LessonType.VIDEO,
                  isPublished: false,
                },
              ],
            },
          },
        ],
      },
    },
  })
  console.log(`📚 Course 2 created: ${course2.title}`)

  const course3 = await prisma.course.create({
    data: {
      title: "Chiến lược quản trị doanh nghiệp 4.0",
      description: "Dành cho cấp quản lý và CEO. Phân tích dữ liệu và ra quyết định dựa trên AI.",
      imageUrl: "https://picsum.photos/seed/business/800/600",
      price: 599.0,
      status: CourseStatus.ARCHIVED,
      categoryType: CategoryType.BUSINESS,
      level: CourseLevel.ADVANCED,
      teacherId: teacher.id,
    },
  })
  console.log(`📚 Course 3 created: ${course3.title}`)

  console.log("✅ Seeding finished.")

  const student = await prisma.user.upsert({
    where: { email: "student@example.com" },
    update: {
      hashedPassword,
    },
    create: {
      email: "student@example.com",
      name: "Sinh Viên Demo",
      role: UserRole.STUDENT,
      hashedPassword,
      image: "https://i.pravatar.cc/150?u=student",
    },
  })
  console.log(`👤 Student created: ${student.email}`)

  await prisma.enrollment.create({
    data: {
      studentId: student.id,
      courseId: course1.id,
      progress: 0,
      enrollmentDate: new Date(),
      lastActiveAt: new Date(),
    },
  })
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
