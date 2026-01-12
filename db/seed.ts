/* eslint-disable */
// @ts-nocheck
import {
  AssignmentStatus,
  AssignmentType,
  CategoryType,
  CourseLevel,
  CourseStatus,
  LessonType,
  PrismaClient,
  SubmissionStatus,
  UserRole,
} from "@prisma/client"
import { SecurePassword } from "@blitzjs/auth/secure-password.js"

const prisma = new PrismaClient()
const DEFAULT_PASSWORD = "12345678"

// eslint-disable-next-line max-lines-per-function
const seed = async () => {
  console.log("🌱 Starting Clean Seeding (Duration Fixed)...")

  await prisma.systemActivityLog.deleteMany().catch(() => null)
  await prisma.notification.deleteMany().catch(() => null)
  await prisma.commentLike.deleteMany().catch(() => null)
  await prisma.comment.deleteMany().catch(() => null)
  await prisma.rubricItemGrade.deleteMany().catch(() => null)
  await prisma.submissionAnswer.deleteMany().catch(() => null)
  await prisma.submissionFile.deleteMany().catch(() => null)
  await prisma.submission.deleteMany().catch(() => null)
  await prisma.assignmentQuestion.deleteMany().catch(() => null)
  await prisma.assignmentFile.deleteMany().catch(() => null)
  await prisma.userProgress.deleteMany().catch(() => null)
  await prisma.attendance.deleteMany().catch(() => null)
  await prisma.enrollment.deleteMany().catch(() => null)
  await prisma.lesson.deleteMany().catch(() => null)
  await prisma.assignment.deleteMany().catch(() => null)
  await prisma.module.deleteMany().catch(() => null)
  await prisma.classSession.deleteMany().catch(() => null)
  await prisma.examSession.deleteMany().catch(() => null)
  await prisma.attachment.deleteMany().catch(() => null)
  await prisma.course.deleteMany().catch(() => null)
  await prisma.session.deleteMany().catch(() => null)
  await prisma.token.deleteMany().catch(() => null)
  await prisma.notificationSetting.deleteMany().catch(() => null)
  await prisma.user.deleteMany().catch(() => null)

  console.log("🧹 Database cleaned.")

  const hashedPassword = await SecurePassword.hash(DEFAULT_PASSWORD)
  const teacher = await prisma.user.create({
    data: {
      email: "teacher@gmail.com",
      name: "Thầy Giáo Demo",
      role: UserRole.TEACHER,
      hashedPassword,
      bio: "Giảng viên chuyên ngành Công nghệ phần mềm.",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Teacher",
      notificationSetting: { create: {} },
    },
  })

  const courseNextJS = await prisma.course.create({
    data: {
      title: "Fullstack Next.js 14 Ultimate",
      description: "Khóa học xây dựng hệ thống LMS thực chiến từ A-Z.",
      imageUrl: "https://picsum.photos/seed/nextjs/800/600",
      status: CourseStatus.PUBLISHED,
      categoryType: CategoryType.PROGRAMMING,
      level: CourseLevel.INTERMEDIATE,
      teacherId: teacher.id,
      price: 0,
      isAutoEnroll: true,
      modules: {
        create: [
          {
            title: "Chương 1: Khởi động",
            position: 1,
            isPublished: true,
            lessons: {
              create: [
                {
                  title: "Giới thiệu khóa học",
                  position: 1,
                  type: LessonType.VIDEO,
                  isPublished: true,
                  duration: 10,
                  videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
                },
              ],
            },
          },
        ],
      },
    },
  })

  const moduleExerciseNextJS = await prisma.module.create({
    data: {
      title: "Chương 2: Bài tập thực hành",
      courseId: courseNextJS.id,
      position: 2,
      isPublished: true,
    },
  })

  const assignmentNextJS = await prisma.assignment.create({
    data: {
      title: "Bài tập 1: Thiết kế Database Schema",
      description: "Vẽ sơ đồ ERD cho dự án LMS và viết file schema.prisma.",
      instructions: "Nộp file ảnh diagram và link repository GitHub.",
      assignmentType: AssignmentType.ESSAY,
      assignmentStatus: AssignmentStatus.PUBLISHED,
      maxScore: 100,
      duration: 90,
    },
  })

  const lessonAssignmentNextJS = await prisma.lesson.create({
    data: {
      title: "Nộp bài tập: Database Schema",
      moduleId: moduleExerciseNextJS.id,
      position: 1,
      type: LessonType.ASSIGNMENT,
      isPublished: true,
      assignmentId: assignmentNextJS.id,
    },
  })

  const studentA = await prisma.user.create({
    data: {
      email: "nguyenvana@example.com",
      hashedPassword,
      role: UserRole.STUDENT,
      name: "Nguyễn Văn A",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=NguyenVanA",
      notificationSetting: { create: {} },
    },
  })

  await prisma.user.create({
    data: {
      email: "student@example.com",
      hashedPassword,
      role: UserRole.STUDENT,
      name: "Sinh Viên Demo",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Demo",
      notificationSetting: { create: {} },
    },
  })

  console.log("Đang tạo khóa học React Advanced...")

  const reactCourse = await prisma.course.create({
    data: {
      title: "React Development Advanced",
      description: "Khóa học chuyên sâu về React, Hooks và Performance.",
      imageUrl:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/React-icon.svg/1200px-React-icon.svg.png",
      status: CourseStatus.PUBLISHED,
      categoryType: CategoryType.PROGRAMMING,
      level: CourseLevel.ADVANCED,
      teacherId: teacher.id,
      isAutoEnroll: false,
    },
  })

  const moduleReact1 = await prisma.module.create({
    data: {
      title: "Chương 1: Hooks Cơ Bản",
      courseId: reactCourse.id,
      position: 1,
      isPublished: true,
    },
  })

  const moduleReactExercises = await prisma.module.create({
    data: { title: "Bài tập tổng hợp", courseId: reactCourse.id, position: 2, isPublished: true },
  })

  for (let i = 1; i <= 5; i++) {
    await prisma.lesson.create({
      data: {
        title: `Bài học ${i}: React Hooks phần ${i}`,
        moduleId: moduleReact1.id,
        position: i,
        type: LessonType.VIDEO,
        isPublished: true,
        duration: 15,
      },
    })
  }

  const assignmentsData = [
    { title: "Bài tập 1: React Basics", maxScore: 100, duration: 45 },
    { title: "Bài tập 2: State Management", maxScore: 100, duration: 60 },
    { title: "Bài tập 3: Component Lifecycle", maxScore: 100, duration: 30 },
  ]

  const createdAssignmentIds: string[] = []

  for (let i = 0; i < assignmentsData.length; i++) {
    const assignData = assignmentsData[i]
    if (!assignData) continue

    const newAssign = await prisma.assignment.create({
      data: {
        title: assignData.title,
        description: "Mô tả bài tập...",
        assignmentType: AssignmentType.ESSAY,
        assignmentStatus: AssignmentStatus.PUBLISHED,
        maxScore: assignData.maxScore,
        duration: assignData.duration,
      },
    })
    createdAssignmentIds.push(newAssign.id)

    await prisma.lesson.create({
      data: {
        title: `Nộp: ${assignData.title}`,
        moduleId: moduleReactExercises.id,
        position: i + 1,
        type: LessonType.ASSIGNMENT,
        isPublished: true,
        assignmentId: newAssign.id,
      },
    })
  }

  await prisma.enrollment.create({
    data: {
      studentId: studentA.id,
      courseId: reactCourse.id,
      progress: 50,
      enrollmentDate: new Date("2026-01-01"),
      lastActiveAt: new Date(),
    },
  })

  const lessonsToComplete = await prisma.lesson.findMany({
    where: { moduleId: moduleReact1.id },
    take: 3,
  })

  for (const lesson of lessonsToComplete) {
    await prisma.userProgress.create({
      data: {
        studentId: studentA.id,
        lessonId: lesson.id,
        isCompleted: true,
        completedAt: new Date(),
      },
    })
  }

  const firstAssignId = createdAssignmentIds[0]
  if (firstAssignId) {
    const lessonOfAssign1 = await prisma.lesson.findFirst({
      where: { assignmentId: firstAssignId },
    })

    if (lessonOfAssign1) {
      await prisma.submission.create({
        data: {
          studentId: studentA.id,
          assignmentId: firstAssignId,
          lessonId: lessonOfAssign1.id,
          status: SubmissionStatus.GRADED,
          score: 85,
          feedback: "Bài làm tốt.",
          submittedAt: new Date(),
          gradedAt: new Date(),
        },
      })
    }
  }

  console.log("✅ Seed completed successfully!")
  console.log(`- Student A: nguyenvana@example.com / ${DEFAULT_PASSWORD}`)
  console.log(`- Student Demo: student@example.com / ${DEFAULT_PASSWORD}`)
}

export default seed

seed()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
