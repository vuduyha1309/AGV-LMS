/* eslint-disable */
import {
  AssignmentStatus,
  AssignmentType,
  CategoryType,
  CourseLevel,
  CourseStatus,
  LessonType,
  PrismaClient,
  SubmissionStatus, // Cần import thêm cái này
  UserRole,
} from "@prisma/client"
import { SecurePassword } from "@blitzjs/auth/secure-password.js"

const prisma = new PrismaClient()
const DEFAULT_PASSWORD = "12345678"

async function seed() {
  console.log("🌱 Starting Clean Seeding...")

  // 1. Dọn dẹp dữ liệu cũ (Xóa theo thứ tự quan hệ ngược để tránh lỗi)
  await prisma.commentLike.deleteMany()
  await prisma.comment.deleteMany()
  await prisma.rubricItemGrade.deleteMany()
  await prisma.submissionFile.deleteMany()
  await prisma.submission.deleteMany()
  await prisma.assignment.deleteMany()
  await prisma.userProgress.deleteMany()
  await prisma.enrollment.deleteMany()
  await prisma.lesson.deleteMany()
  await prisma.module.deleteMany()
  await prisma.course.deleteMany()
  await prisma.user.deleteMany()

  const hashedPassword = await SecurePassword.hash(DEFAULT_PASSWORD)

  // 2. Tạo Giảng viên
  const teacher = await prisma.user.create({
    data: {
      email: "teacher@gmail.com",
      name: "Thầy Giáo Demo",
      role: UserRole.TEACHER,
      hashedPassword,
      bio: "Giảng viên chuyên ngành Công nghệ phần mềm.",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Teacher",
    },
  })

  // 3. Tạo Khóa học Cấu trúc Chuẩn (Next.js)
  const course = await prisma.course.create({
    data: {
      title: "Fullstack Next.js 14 Ultimate",
      description: "Khóa học xây dựng hệ thống LMS thực chiến từ A-Z.",
      imageUrl: "https://picsum.photos/seed/nextjs/800/600",
      status: CourseStatus.PUBLISHED,
      categoryType: CategoryType.PROGRAMMING,
      level: CourseLevel.INTERMEDIATE,
      teacherId: teacher.id,
      modules: {
        create: [
          {
            title: "Chương 1: Khởi động dự án",
            position: 1,
            isPublished: true,
            lessons: {
              create: [
                {
                  title: "Cài đặt Next.js & Tailwind",
                  position: 1,
                  type: LessonType.VIDEO,
                  isPublished: true,
                  duration: 15,
                },
                {
                  title: "Cấu trúc thư mục chuẩn",
                  position: 2,
                  type: LessonType.TEXT,
                  isPublished: true,
                  duration: 10,
                },
                {
                  title: "Thiết lập Prisma & Database",
                  position: 3,
                  type: LessonType.VIDEO,
                  isPublished: true,
                  duration: 20,
                },
              ],
            },
          },
          {
            title: "Chương 2: Authentication & Security",
            position: 2,
            isPublished: true,
            lessons: {
              create: [
                {
                  title: "Đăng ký & Đăng nhập",
                  position: 1,
                  type: LessonType.VIDEO,
                  isPublished: true,
                  duration: 25,
                },
                {
                  title: "Bảo mật Route & Session",
                  position: 2,
                  type: LessonType.TEXT,
                  isPublished: true,
                  duration: 15,
                },
                {
                  title: "Phân quyền (RBAC)",
                  position: 3,
                  type: LessonType.VIDEO,
                  isPublished: true,
                  duration: 30,
                },
              ],
            },
          },
        ],
      },
    },
  })

  // 4. Tạo Bài tập (Assignment) cho khóa Next.js
  await prisma.assignment.create({
    data: {
      title: "Bài tập 1: Thiết kế Database Schema",
      description: "Vẽ sơ đồ ERD cho dự án LMS và viết file schema.prisma.",
      instructions: "Nộp file ảnh diagram và link repository GitHub.",
      courseId: course.id,
      assignmentType: AssignmentType.ESSAY,
      assignmentStatus: AssignmentStatus.PENDING,
      maxScore: 100,
      deadline: new Date(new Date().setDate(new Date().getDate() + 7)),
    },
  })

  // 5. Tạo 3 Sinh viên Mặc định (Tiến độ = 0%)
  const studentNames = ["Nguyễn Văn An", "Trần Thị Bích", "Lê Hoàng Nam"]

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
        courseId: course.id,
        progress: 0,
        enrollmentDate: new Date(),
        lastActiveAt: new Date(),
      },
    })
  }

  // =========================================================================
  // 👇 PHẦN MỚI THÊM: TẠO DỮ LIỆU MẪU CHO NGUYỄN VĂN A (GIỐNG HÌNH)
  // =========================================================================
  console.log("🎨 Đang tạo dữ liệu mẫu cho sinh viên Nguyễn Văn A...")

  // A. Tạo Khóa học "React Development Advanced"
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

  // B. Tạo Modules và Bài học (Khớp số lượng bài học trong hình)
  const modulesData = [
    { title: "Chương 1: Giới thiệu và cơ bản", lessonCount: 5 },
    { title: "Chương 2: Nâng cao", lessonCount: 10 },
    { title: "Chương 3: Thực hành", lessonCount: 5 },
  ]

  for (let i = 0; i < modulesData.length; i++) {
    const modData = modulesData[i]
    if (!modData) continue

    await prisma.module.create({
      data: {
        title: modData.title,
        courseId: reactCourse.id,
        position: i + 1,
        isPublished: true,
        lessons: {
          create: Array.from({ length: modData.lessonCount }).map((_, idx) => ({
            title: `Bài học ${idx + 1} của ${modData.title}`,
            position: idx + 1,
            type: LessonType.VIDEO,
            isPublished: true,
            duration: 15,
          })),
        },
      },
    })
  }

  // C. Tạo 3 Bài tập (Assignments)
  const assignmentsData = [
    {
      title: "Bài tập 1: React Basics",
      maxScore: 100,
      deadline: new Date("2026-01-15"),
    },
    {
      title: "Bài tập 2: State Management",
      maxScore: 100,
      deadline: new Date("2026-01-20"),
    },
    {
      title: "Bài tập 3: Component Lifecycle",
      maxScore: 100,
      deadline: new Date("2026-01-25"),
    },
  ]

  for (const assign of assignmentsData) {
    await prisma.assignment.create({
      data: {
        title: assign.title,
        description: "Mô tả bài tập...",
        courseId: reactCourse.id,
        assignmentType: AssignmentType.ESSAY,
        assignmentStatus: AssignmentStatus.PENDING,
        maxScore: assign.maxScore,
        deadline: assign.deadline,
      },
    })
  }

  // D. Tạo Sinh viên "Nguyễn Văn A"
  const studentA = await prisma.user.create({
    data: {
      email: "nguyenvana@example.com",
      hashedPassword, // Dùng lại biến hashedPassword ở trên
      role: UserRole.STUDENT,
      name: "Nguyễn Văn A",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=NguyenVanA",
    },
  })

  // E. Ghi danh sinh viên vào khóa học (Tổng quan 75%)
  await prisma.enrollment.create({
    data: {
      studentId: studentA.id,
      courseId: reactCourse.id,
      progress: 75, // Set cứng 75% như hình
      enrollmentDate: new Date("2026-01-01"), // Ngày tham gia
      lastActiveAt: new Date("2026-01-20"), // Hoạt động gần nhất
    },
  })

  // F. Giả lập Tiến độ học (UserProgress)
  const createdModules = await prisma.module.findMany({
    where: { courseId: reactCourse.id },
    include: { lessons: { orderBy: { position: "asc" } } },
    orderBy: { position: "asc" },
  })

  // Kịch bản hoàn thành: [5 bài, 8 bài, 2 bài]
  const completionPlan = [5, 8, 2]

  for (let m = 0; m < createdModules.length; m++) {
    const module = createdModules[m]
    if (!module) continue

    const lessons = module.lessons
    const countToComplete = completionPlan[m] || 0

    for (let l = 0; l < countToComplete; l++) {
      const lesson = lessons[l]
      if (lesson) {
        await prisma.userProgress.create({
          data: {
            studentId: studentA.id,
            lessonId: lesson.id,
            isCompleted: true,
            completedAt: new Date(),
          },
        })
      }
    }
  }

  // G. Chấm điểm Bài tập (Submissions)
  const createdAssignments = await prisma.assignment.findMany({
    where: { courseId: reactCourse.id },
    orderBy: { title: "asc" },
  })

  const gradesData = [
    {
      score: 85,
      feedback: "Bài làm tốt, cần cải thiện phần state management",
      submittedAt: "2026-01-10",
    },
    {
      score: 92,
      feedback: "Xuất sắc! Hiểu rõ về useState và useEffect",
      submittedAt: "2026-01-15",
    },
    {
      score: 78,
      feedback: "Cần ôn lại phần lifecycle methods",
      submittedAt: "2026-01-18",
    },
  ]

  for (let i = 0; i < createdAssignments.length; i++) {
    const assignment = createdAssignments[i]
    const grade = gradesData[i]

    if (assignment && grade) {
      await prisma.submission.create({
        data: {
          assignmentId: assignment.id,
          studentId: studentA.id,
          content: "Link Github bài làm...",
          status: SubmissionStatus.GRADED,
          score: grade.score,
          feedback: grade.feedback,
          submittedAt: new Date(grade.submittedAt),
        },
      })
    }
  }

  console.log("✅ Clean Seeding hoàn tất! Dữ liệu sẵn sàng cho Realtime test.")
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
