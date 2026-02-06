/* eslint-disable */
// @ts-nocheck
import {
  AssignmentStatus,
  AttendanceStatus,
  CategoryType,
  ClassType,
  CourseLevel,
  CourseStatus,
  EntityType,
  ExamType,
  LessonType,
  LogAction,
  NotificationType,
  PrismaClient,
  SubmissionStatus,
  UserRole,
  UserStatus,
} from "@prisma/client"
import bcrypt from "bcryptjs"

const prisma = new PrismaClient()
const DEFAULT_PASSWORD = "12345678"

// eslint-disable-next-line max-lines-per-function
const seed = async () => {
  console.log("🌱 Starting Clean Seeding...")

  // 1. Clean Database
  await prisma.dailyReport.deleteMany().catch(() => null)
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
  await prisma.course.deleteMany().catch(() => null)
  await prisma.session.deleteMany().catch(() => null)
  await prisma.token.deleteMany().catch(() => null)
  await prisma.notificationSetting.deleteMany().catch(() => null)
  await prisma.user.deleteMany().catch(() => null)

  console.log("🧹 Database cleaned.")

  const hashedPassword = await bcrypt.hash(DEFAULT_PASSWORD, 10)

  // =============================================
  // 2. CREATE USERS
  // =============================================
  console.log("👥 Creating users...")

  // Admin
  const admin = await prisma.user.create({
    data: {
      email: "admin@agest.vn",
      name: "Admin Hệ Thống",
      role: UserRole.ADMIN,
      status: UserStatus.ACTIVE,
      hashedPassword,
      bio: "Quản trị viên hệ thống LMS.",
      image: "/avatar.svg",
      notificationSetting: { create: {} },
    },
  })

  // Teacher
  const teacher = await prisma.user.create({
    data: {
      email: "teacher@agest.vn",
      name: "Nguyễn Văn Thầy",
      role: UserRole.TEACHER,
      status: UserStatus.ACTIVE,
      hashedPassword,
      bio: "Giảng viên chuyên ngành Công nghệ phần mềm với 10 năm kinh nghiệm.",
      image: "/avatar.svg",
      notificationSetting: { create: {} },
    },
  })

  // Teacher 2
  const teacher2 = await prisma.user.create({
    data: {
      email: "teacher2@agest.vn",
      name: "Trần Thị Cô",
      role: UserRole.TEACHER,
      status: UserStatus.ACTIVE,
      hashedPassword,
      bio: "Giảng viên chuyên ngành Thiết kế đồ họa.",
      image: "/avatar.svg",
      notificationSetting: { create: {} },
    },
  })

  // Students
  const student1 = await prisma.user.create({
    data: {
      email: "student01@agest.vn",
      hashedPassword,
      role: UserRole.STUDENT,
      status: UserStatus.ACTIVE,
      name: "Nguyễn Văn An",
      image: "/avatar.svg",
      notificationSetting: { create: {} },
    },
  })

  const student2 = await prisma.user.create({
    data: {
      email: "student02@agest.vn",
      hashedPassword,
      role: UserRole.STUDENT,
      status: UserStatus.ACTIVE,
      name: "Trần Thị Bình",
      image: "/avatar.svg",
      notificationSetting: { create: {} },
    },
  })

  const student3 = await prisma.user.create({
    data: {
      email: "student03@agest.vn",
      hashedPassword,
      role: UserRole.STUDENT,
      status: UserStatus.ACTIVE,
      name: "Lê Văn Cường",
      image: "/avatar.svg",
      notificationSetting: { create: {} },
    },
  })

  const student4 = await prisma.user.create({
    data: {
      email: "student04@agest.vn",
      hashedPassword,
      role: UserRole.STUDENT,
      status: UserStatus.ACTIVE,
      name: "Phạm Thị Dung",
      image: "/avatar.svg",
      notificationSetting: { create: {} },
    },
  })

  const student5 = await prisma.user.create({
    data: {
      email: "student05@agest.vn",
      hashedPassword,
      role: UserRole.STUDENT,
      status: UserStatus.PENDING,
      name: "Hoàng Văn Em",
      image: "/avatar.svg",
      notificationSetting: { create: {} },
    },
  })

  const students = [student1, student2, student3, student4, student5]

  // =============================================
  // 3. CREATE COURSES
  // =============================================
  console.log("📚 Creating courses...")

  // Course 1: Next.js (Published)
  const courseNextJS = await prisma.course.create({
    data: {
      title: "Fullstack Next.js 14 Ultimate",
      description:
        "Khóa học xây dựng hệ thống LMS thực chiến từ A-Z. Bạn sẽ học cách tạo ứng dụng web hiện đại với Next.js, Prisma, và PostgreSQL.",
      imageUrl: "/images/placeholder-course.svg",
      status: CourseStatus.PUBLISHED,
      categoryType: CategoryType.PROGRAMMING,
      level: CourseLevel.INTERMEDIATE,
      teacherId: teacher.id,
      price: 0,
      duration: 1200,
      maxStudents: 50,
      isAutoEnroll: true,
      hasCertificate: true,
    },
  })

  // Course 2: React Advanced (Published)
  const courseReact = await prisma.course.create({
    data: {
      title: "React Development Advanced",
      description: "Khóa học chuyên sâu về React, Hooks, Redux và Performance Optimization.",
      imageUrl: "/images/placeholder-course.svg",
      status: CourseStatus.PUBLISHED,
      categoryType: CategoryType.PROGRAMMING,
      level: CourseLevel.ADVANCED,
      teacherId: teacher.id,
      price: 500000,
      duration: 900,
      maxStudents: 30,
      isAutoEnroll: false,
      hasCertificate: true,
    },
  })

  // Course 3: UI/UX Design (Published)
  const courseDesign = await prisma.course.create({
    data: {
      title: "UI/UX Design Fundamentals",
      description: "Học thiết kế giao diện người dùng từ cơ bản đến nâng cao với Figma.",
      imageUrl: "/images/placeholder-course.svg",
      status: CourseStatus.PUBLISHED,
      categoryType: CategoryType.DESIGN,
      level: CourseLevel.BEGINNER,
      teacherId: teacher2.id,
      price: 300000,
      duration: 600,
      maxStudents: 40,
      isAutoEnroll: false,
      hasCertificate: true,
    },
  })

  // Course 4: Digital Marketing (Draft)
  const courseMarketing = await prisma.course.create({
    data: {
      title: "Digital Marketing Mastery",
      description: "Chiến lược marketing số toàn diện cho doanh nghiệp.",
      imageUrl: "/images/placeholder-course.svg",
      status: CourseStatus.DRAFT,
      categoryType: CategoryType.MARKETING,
      level: CourseLevel.INTERMEDIATE,
      teacherId: teacher2.id,
      price: 400000,
      duration: 480,
      maxStudents: 100,
      isAutoEnroll: false,
    },
  })

  // Course 5: Data Science (Archived)
  const courseDataScience = await prisma.course.create({
    data: {
      title: "Data Science with Python",
      description: "Phân tích dữ liệu và Machine Learning với Python.",
      imageUrl: "/images/placeholder-course.svg",
      status: CourseStatus.ARCHIVED,
      categoryType: CategoryType.DATA_SCIENCE,
      level: CourseLevel.ADVANCED,
      teacherId: teacher.id,
      price: 800000,
      duration: 1500,
      maxStudents: 25,
      isAutoEnroll: false,
      hasCertificate: true,
    },
  })

  // =============================================
  // 4. CREATE MODULES & LESSONS
  // =============================================
  console.log("📖 Creating modules and lessons...")

  // --- Next.js Course Modules ---
  const moduleNextJS1 = await prisma.module.create({
    data: {
      title: "Chương 1: Giới thiệu Next.js",
      courseId: courseNextJS.id,
      position: 1,
      isPublished: true,
    },
  })

  const moduleNextJS2 = await prisma.module.create({
    data: {
      title: "Chương 2: Routing và Navigation",
      courseId: courseNextJS.id,
      position: 2,
      isPublished: true,
    },
  })

  const moduleNextJS3 = await prisma.module.create({
    data: {
      title: "Chương 3: Database với Prisma",
      courseId: courseNextJS.id,
      position: 3,
      isPublished: true,
    },
  })

  // Lessons for Module 1
  const lessonNextJS1_1 = await prisma.lesson.create({
    data: {
      title: "Giới thiệu khóa học",
      moduleId: moduleNextJS1.id,
      position: 1,
      type: LessonType.VIDEO,
      isPublished: true,
      duration: 15,
      videoUrl: "https://www.youtube.com/watch?v=example1",
      description: "Tổng quan về khóa học và những gì bạn sẽ học được.",
    },
  })

  const lessonNextJS1_2 = await prisma.lesson.create({
    data: {
      title: "Cài đặt môi trường",
      moduleId: moduleNextJS1.id,
      position: 2,
      type: LessonType.TEXT,
      isPublished: true,
      content:
        "## Hướng dẫn cài đặt\n\n1. Cài đặt Node.js\n2. Cài đặt VS Code\n3. Tạo project Next.js mới",
    },
  })

  const lessonNextJS1_3 = await prisma.lesson.create({
    data: {
      title: "Hello World với Next.js",
      moduleId: moduleNextJS1.id,
      position: 3,
      type: LessonType.VIDEO,
      isPublished: true,
      duration: 20,
      videoUrl: "https://www.youtube.com/watch?v=example2",
    },
  })

  // Lessons for Module 2
  for (let i = 1; i <= 4; i++) {
    await prisma.lesson.create({
      data: {
        title: `Bài ${i}: Routing phần ${i}`,
        moduleId: moduleNextJS2.id,
        position: i,
        type: LessonType.VIDEO,
        isPublished: true,
        duration: 15 + i * 5,
      },
    })
  }

  // --- React Course Modules ---
  const moduleReact1 = await prisma.module.create({
    data: {
      title: "Chương 1: React Hooks Deep Dive",
      courseId: courseReact.id,
      position: 1,
      isPublished: true,
    },
  })

  const moduleReact2 = await prisma.module.create({
    data: {
      title: "Chương 2: State Management",
      courseId: courseReact.id,
      position: 2,
      isPublished: true,
    },
  })

  // Lessons for React Module 1
  const reactLessons = []
  for (let i = 1; i <= 5; i++) {
    const lesson = await prisma.lesson.create({
      data: {
        title: `Bài ${i}: React Hooks phần ${i}`,
        moduleId: moduleReact1.id,
        position: i,
        type: LessonType.VIDEO,
        isPublished: true,
        duration: 20,
      },
    })
    reactLessons.push(lesson)
  }

  // --- Design Course Modules ---
  const moduleDesign1 = await prisma.module.create({
    data: {
      title: "Chương 1: Nguyên tắc thiết kế",
      courseId: courseDesign.id,
      position: 1,
      isPublished: true,
    },
  })

  for (let i = 1; i <= 3; i++) {
    await prisma.lesson.create({
      data: {
        title: `Bài ${i}: Design Principles ${i}`,
        moduleId: moduleDesign1.id,
        position: i,
        type: LessonType.VIDEO,
        isPublished: true,
        duration: 25,
      },
    })
  }

  // =============================================
  // 5. CREATE ASSIGNMENTS & QUESTIONS
  // =============================================
  console.log("📝 Creating assignments and questions...")

  // Assignment 1: Quiz type
  const assignment1 = await prisma.assignment.create({
    data: {
      title: "Quiz: Kiến thức Next.js cơ bản",
      description: "Kiểm tra kiến thức về Next.js App Router và các khái niệm cơ bản.",
      instructions: "Chọn đáp án đúng cho mỗi câu hỏi. Thời gian làm bài: 30 phút.",
      assignmentStatus: AssignmentStatus.PUBLISHED,
      maxScore: 100,
      duration: 30,
      shouldShuffleQuestions: true,
      tags: ["Next.js", "Quiz", "Beginner"],
      createdBy: teacher.id,
    },
  })

  // Questions for Assignment 1
  await prisma.assignmentQuestion.createMany({
    data: [
      {
        assignmentId: assignment1.id,
        question: "Next.js sử dụng framework nào?",
        content: {
          type: "single-choice",
          options: ["Angular", "Vue", "React", "Svelte"],
        },
        answer: { index: 2, value: "C" },
        order: 1,
      },
      {
        assignmentId: assignment1.id,
        question: "Thư mục nào chứa các route trong App Router?",
        content: {
          type: "single-choice",
          options: ["pages", "app", "routes", "src"],
        },
        answer: { index: 1, value: "B" },
        order: 2,
      },
      {
        assignmentId: assignment1.id,
        question: "Server Component là gì?",
        content: {
          type: "single-choice",
          options: [
            "Component chạy trên client",
            "Component chạy trên server",
            "Component hybrid",
            "API endpoint",
          ],
        },
        answer: { index: 1, value: "B" },
        order: 3,
      },
      {
        assignmentId: assignment1.id,
        question: "File nào định nghĩa layout chung?",
        content: {
          type: "single-choice",
          options: ["page.tsx", "layout.tsx", "template.tsx", "root.tsx"],
        },
        answer: { index: 1, value: "B" },
        order: 4,
      },
      {
        assignmentId: assignment1.id,
        question: "Prisma là gì?",
        content: {
          type: "single-choice",
          options: ["CSS Framework", "ORM", "Testing Library", "State Management"],
        },
        answer: { index: 1, value: "B" },
        order: 5,
      },
    ],
  })

  // Assignment 2: Fill in blank
  const assignment2 = await prisma.assignment.create({
    data: {
      title: "Điền từ: React Hooks",
      description: "Điền từ còn thiếu vào chỗ trống.",
      instructions: "Điền đúng tên hook vào mỗi câu.",
      assignmentStatus: AssignmentStatus.PUBLISHED,
      maxScore: 50,
      duration: 20,
      tags: ["React", "Hooks", "Fill-in-blank"],
      createdBy: teacher.id,
    },
  })

  await prisma.assignmentQuestion.createMany({
    data: [
      {
        assignmentId: assignment2.id,
        question: "Hook ____ được sử dụng để quản lý state trong functional component.",
        content: { type: "fill-blank", options: ["", "", "", ""] },
        answer: { value: "useState" },
        order: 1,
      },
      {
        assignmentId: assignment2.id,
        question: "Hook ____ được sử dụng để thực hiện side effects.",
        content: { type: "fill-blank", options: ["", "", "", ""] },
        answer: { value: "useEffect" },
        order: 2,
      },
      {
        assignmentId: assignment2.id,
        question: "Hook ____ giúp tối ưu performance bằng cách memoize giá trị.",
        content: { type: "fill-blank", options: ["", "", "", ""] },
        answer: { value: "useMemo" },
        order: 3,
      },
    ],
  })

  // Assignment 3: Essay/File upload
  const assignment3 = await prisma.assignment.create({
    data: {
      title: "Bài tập: Thiết kế Database Schema",
      description: "Thiết kế database schema cho ứng dụng e-commerce.",
      instructions: "1. Vẽ sơ đồ ERD\n2. Viết file schema.prisma\n3. Giải thích các mối quan hệ",
      assignmentStatus: AssignmentStatus.PUBLISHED,
      maxScore: 100,
      duration: 120,
      canSubmitLate: true,
      tags: ["Database", "Prisma", "Design"],
      createdBy: teacher.id,
    },
  })

  await prisma.assignmentQuestion.create({
    data: {
      assignmentId: assignment3.id,
      question: "Nộp file ERD và schema.prisma",
      content: { type: "file_upload", allowedTypes: [".png", ".jpg", ".prisma", ".pdf"] },
      shouldRequireFileUpload: true,
      order: 1,
    },
  })

  // Assignment 4: Draft
  const assignment4 = await prisma.assignment.create({
    data: {
      title: "Quiz: Advanced Patterns (Draft)",
      description: "Câu hỏi về các design patterns trong React.",
      assignmentStatus: AssignmentStatus.DRAFT,
      maxScore: 100,
      duration: 45,
      createdBy: teacher.id,
    },
  })

  // Create lessons for assignments
  const lessonAssign1 = await prisma.lesson.create({
    data: {
      title: "Kiểm tra: Next.js cơ bản",
      moduleId: moduleNextJS3.id,
      position: 1,
      type: LessonType.ASSIGNMENT,
      isPublished: true,
      assignmentId: assignment1.id,
    },
  })

  const lessonAssign2 = await prisma.lesson.create({
    data: {
      title: "Bài tập: React Hooks",
      moduleId: moduleReact1.id,
      position: 6,
      type: LessonType.ASSIGNMENT,
      isPublished: true,
      assignmentId: assignment2.id,
    },
  })

  const lessonAssign3 = await prisma.lesson.create({
    data: {
      title: "Bài tập: Database Schema",
      moduleId: moduleNextJS3.id,
      position: 2,
      type: LessonType.ASSIGNMENT,
      isPublished: true,
      assignmentId: assignment3.id,
    },
  })

  // =============================================
  // 6. CREATE ENROLLMENTS
  // =============================================
  console.log("📋 Creating enrollments...")

  // Enroll students to courses
  const enrollments = await Promise.all([
    // Next.js course - all students
    ...students.slice(0, 4).map((student, index) =>
      prisma.enrollment.create({
        data: {
          studentId: student.id,
          courseId: courseNextJS.id,
          progress: [30, 60, 100, 15][index] || 0,
          enrollmentDate: new Date(`2026-01-0${index + 1}`),
          lastActiveAt: new Date(),
          completedAt: index === 2 ? new Date() : null,
        },
      })
    ),
    // React course - student 1, 2, 3
    ...students.slice(0, 3).map((student, index) =>
      prisma.enrollment.create({
        data: {
          studentId: student.id,
          courseId: courseReact.id,
          progress: [50, 25, 0][index] || 0,
          enrollmentDate: new Date(`2026-01-1${index}`),
          lastActiveAt: new Date(),
        },
      })
    ),
    // Design course - student 2, 4
    prisma.enrollment.create({
      data: {
        studentId: student2.id,
        courseId: courseDesign.id,
        progress: 40,
        enrollmentDate: new Date("2026-01-15"),
        lastActiveAt: new Date(),
      },
    }),
    prisma.enrollment.create({
      data: {
        studentId: student4.id,
        courseId: courseDesign.id,
        progress: 20,
        enrollmentDate: new Date("2026-01-20"),
        lastActiveAt: new Date(),
      },
    }),
  ])

  // =============================================
  // 7. CREATE USER PROGRESS
  // =============================================
  console.log("📈 Creating user progress...")

  // Student 1 progress in Next.js
  await prisma.userProgress.createMany({
    data: [
      {
        studentId: student1.id,
        lessonId: lessonNextJS1_1.id,
        isCompleted: true,
        completedAt: new Date("2026-01-05"),
      },
      {
        studentId: student1.id,
        lessonId: lessonNextJS1_2.id,
        isCompleted: true,
        completedAt: new Date("2026-01-06"),
      },
      { studentId: student1.id, lessonId: lessonNextJS1_3.id, isCompleted: false },
    ],
  })

  // Student 2 progress in React
  for (const lesson of reactLessons.slice(0, 3)) {
    await prisma.userProgress.create({
      data: {
        studentId: student2.id,
        lessonId: lesson.id,
        isCompleted: true,
        completedAt: new Date(),
      },
    })
  }

  // =============================================
  // 8. CREATE SUBMISSIONS
  // =============================================
  console.log("📤 Creating submissions...")

  // Submission 1: Graded
  const submission1 = await prisma.submission.create({
    data: {
      assignmentId: assignment1.id,
      studentId: student1.id,
      lessonId: lessonAssign1.id,
      status: SubmissionStatus.GRADED,
      score: 80,
      feedback: "Làm bài tốt! Cần xem lại câu 3.",
      submittedAt: new Date("2026-01-10"),
      gradedAt: new Date("2026-01-11"),
    },
  })

  // Submission answers
  await prisma.submissionAnswer.createMany({
    data: [
      {
        submissionId: submission1.id,
        assignmentQuestionId: (await prisma.assignmentQuestion.findFirst({
          where: { assignmentId: assignment1.id, order: 1 },
        }))!.id,
        answer: { index: 2, value: "C" },
      },
      {
        submissionId: submission1.id,
        assignmentQuestionId: (await prisma.assignmentQuestion.findFirst({
          where: { assignmentId: assignment1.id, order: 2 },
        }))!.id,
        answer: { index: 1, value: "B" },
      },
      {
        submissionId: submission1.id,
        assignmentQuestionId: (await prisma.assignmentQuestion.findFirst({
          where: { assignmentId: assignment1.id, order: 3 },
        }))!.id,
        answer: { index: 1, value: "A" },
      },
    ],
  })

  // Submission 2: Submitted (pending grade)
  await prisma.submission.create({
    data: {
      assignmentId: assignment3.id,
      studentId: student2.id,
      lessonId: lessonAssign3.id,
      status: SubmissionStatus.SUBMITTED,
      submittedAt: new Date("2026-02-01"),
    },
  })

  // Submission 3: Late
  await prisma.submission.create({
    data: {
      assignmentId: assignment2.id,
      studentId: student3.id,
      lessonId: lessonAssign2.id,
      status: SubmissionStatus.LATE,
      submittedAt: new Date("2026-02-05"),
    },
  })

  // Submission 4: Graded with rubric
  const submission4 = await prisma.submission.create({
    data: {
      assignmentId: assignment3.id,
      studentId: student1.id,
      lessonId: lessonAssign3.id,
      status: SubmissionStatus.GRADED,
      score: 92,
      feedback: "Thiết kế rất tốt, ERD rõ ràng và đầy đủ.",
      submittedAt: new Date("2026-01-25"),
      gradedAt: new Date("2026-01-27"),
    },
  })

  await prisma.rubricItemGrade.createMany({
    data: [
      {
        submissionId: submission4.id,
        criteriaName: "Độ chính xác ERD",
        score: 28,
        maxScore: 30,
        feedback: "Tốt",
      },
      {
        submissionId: submission4.id,
        criteriaName: "Schema Prisma",
        score: 35,
        maxScore: 40,
        feedback: "Rất tốt",
      },
      {
        submissionId: submission4.id,
        criteriaName: "Giải thích",
        score: 29,
        maxScore: 30,
        feedback: "Đầy đủ",
      },
    ],
  })

  // =============================================
  // 9. CREATE CLASS SESSIONS
  // =============================================
  console.log("🏫 Creating class sessions...")

  const classSession1 = await prisma.classSession.create({
    data: {
      title: "Buổi 1: Giới thiệu Next.js",
      description: "Giới thiệu tổng quan về Next.js và cài đặt môi trường.",
      courseId: courseNextJS.id,
      moduleId: moduleNextJS1.id,
      startTime: new Date("2026-02-10T08:00:00"),
      endTime: new Date("2026-02-10T10:00:00"),
      location: "Phòng Lab A1",
      type: ClassType.LECTURE,
      instructorId: teacher.id,
    },
  })

  const classSession2 = await prisma.classSession.create({
    data: {
      title: "Buổi 2: Thực hành Routing",
      description: "Thực hành tạo routes và navigation.",
      courseId: courseNextJS.id,
      moduleId: moduleNextJS2.id,
      startTime: new Date("2026-02-12T08:00:00"),
      endTime: new Date("2026-02-12T10:00:00"),
      location: "Phòng Lab A1",
      type: ClassType.PRACTICE,
      instructorId: teacher.id,
    },
  })

  const classSession3 = await prisma.classSession.create({
    data: {
      title: "Buổi 3: Database Setup",
      description: "Hướng dẫn cài đặt và sử dụng Prisma.",
      courseId: courseNextJS.id,
      moduleId: moduleNextJS3.id,
      startTime: new Date("2026-02-15T14:00:00"),
      endTime: new Date("2026-02-15T16:00:00"),
      location: "Online - Google Meet",
      type: ClassType.TUTORIAL,
      instructorId: teacher.id,
    },
  })

  // =============================================
  // 10. CREATE EXAM SESSIONS
  // =============================================
  console.log("📝 Creating exam sessions...")

  const exam1 = await prisma.examSession.create({
    data: {
      title: "Kiểm tra giữa kỳ - Next.js",
      courseId: courseNextJS.id,
      startTime: new Date("2026-03-01T08:00:00"),
      endTime: new Date("2026-03-01T10:00:00"),
      location: "Phòng thi B2",
      type: ExamType.MIDTERM,
      maxScore: 10,
      rules: "Không được sử dụng tài liệu. Thời gian: 120 phút.",
      proctorInfo: "GV: Nguyễn Văn Thầy",
    },
  })

  const exam2 = await prisma.examSession.create({
    data: {
      title: "Kiểm tra cuối kỳ - Next.js",
      courseId: courseNextJS.id,
      startTime: new Date("2026-04-15T08:00:00"),
      endTime: new Date("2026-04-15T11:00:00"),
      location: "Phòng thi B2",
      type: ExamType.FINAL,
      maxScore: 10,
      rules: "Được sử dụng tài liệu. Thời gian: 180 phút.",
    },
  })

  // =============================================
  // 11. CREATE ATTENDANCE
  // =============================================
  console.log("✅ Creating attendance records...")

  const attendanceStatuses = [
    AttendanceStatus.PRESENT,
    AttendanceStatus.PRESENT,
    AttendanceStatus.LATE,
    AttendanceStatus.ABSENT,
  ]

  for (let i = 0; i < 4; i++) {
    await prisma.attendance.create({
      data: {
        userId: students[i]!.id,
        classSessionId: classSession1.id,
        status: attendanceStatuses[i]!,
        checkInTime:
          attendanceStatuses[i] !== AttendanceStatus.ABSENT
            ? new Date("2026-02-10T08:05:00")
            : null,
        note: attendanceStatuses[i] === AttendanceStatus.ABSENT ? "Nghỉ có phép" : null,
      },
    })
  }

  // Exam attendance
  await prisma.attendance.createMany({
    data: [
      {
        userId: student1.id,
        examSessionId: exam1.id,
        status: AttendanceStatus.PRESENT,
        checkInTime: new Date("2026-03-01T07:50:00"),
      },
      {
        userId: student2.id,
        examSessionId: exam1.id,
        status: AttendanceStatus.PRESENT,
        checkInTime: new Date("2026-03-01T07:55:00"),
      },
      {
        userId: student3.id,
        examSessionId: exam1.id,
        status: AttendanceStatus.LATE,
        checkInTime: new Date("2026-03-01T08:15:00"),
      },
    ],
  })

  // =============================================
  // 12. CREATE COMMENTS
  // =============================================
  console.log("💬 Creating comments...")

  const comment1 = await prisma.comment.create({
    data: {
      content: "Bài giảng rất hay và dễ hiểu! Cảm ơn thầy.",
      userId: student1.id,
      moduleId: moduleNextJS1.id,
    },
  })

  const comment2 = await prisma.comment.create({
    data: {
      content: "Em có thắc mắc về phần Server Components ạ.",
      userId: student2.id,
      moduleId: moduleNextJS1.id,
    },
  })

  // Reply to comment
  await prisma.comment.create({
    data: {
      content: "Em có thể xem thêm ở tài liệu Next.js docs nhé!",
      userId: teacher.id,
      moduleId: moduleNextJS1.id,
      parentId: comment2.id,
    },
  })

  // Comment likes
  await prisma.commentLike.createMany({
    data: [
      { commentId: comment1.id, userId: student2.id },
      { commentId: comment1.id, userId: student3.id },
      { commentId: comment1.id, userId: teacher.id },
    ],
  })

  // =============================================
  // 13. CREATE NOTIFICATIONS
  // =============================================
  console.log("🔔 Creating notifications...")

  await prisma.notification.createMany({
    data: [
      {
        userId: student1.id,
        senderId: teacher.id,
        courseId: courseNextJS.id,
        type: NotificationType.COURSE_UPDATE,
        title: "Bài giảng mới",
        message: "Thầy vừa cập nhật bài giảng mới trong chương 3.",
        isRead: false,
        linkUrl: `/courses/${courseNextJS.id}`,
      },
      {
        userId: student1.id,
        senderId: teacher.id,
        submissionId: submission1.id,
        type: NotificationType.ASSIGNMENT_GRADED,
        title: "Bài tập đã được chấm",
        message: "Bài Quiz Next.js của bạn đã được chấm điểm: 80/100.",
        isRead: true,
      },
      {
        userId: teacher.id,
        senderId: student2.id,
        courseId: courseNextJS.id,
        type: NotificationType.ASSIGNMENT_SUBMITTED,
        title: "Sinh viên nộp bài",
        message: "Trần Thị Bình vừa nộp bài tập Database Schema.",
        isRead: false,
      },
      {
        userId: student2.id,
        type: NotificationType.ASSIGNMENT_DEADLINE,
        title: "Sắp hết hạn nộp bài",
        message: "Bài tập React Hooks sẽ hết hạn trong 2 ngày.",
        isRead: false,
      },
      {
        userId: teacher.id,
        senderId: student1.id,
        courseId: courseReact.id,
        type: NotificationType.NEW_ENROLLMENT,
        title: "Học viên mới đăng ký",
        message: "Nguyễn Văn An vừa đăng ký khóa học React Advanced.",
        isRead: true,
      },
    ],
  })

  // =============================================
  // 14. CREATE DAILY REPORTS
  // =============================================
  console.log("📊 Creating daily reports...")

  await prisma.dailyReport.createMany({
    data: [
      {
        studentId: student1.id,
        date: new Date("2026-02-05"),
        attendanceRate: "100%",
        progressSummary: "Hoàn thành 2 bài học mới",
        assignmentData: { completed: 1, pending: 2, score: 80 },
        checklist: {
          tasks: ["Xem video bài 1", "Làm quiz", "Đọc tài liệu"],
          completed: [true, true, false],
        },
        note: "Cần tập trung hơn vào phần database.",
      },
      {
        studentId: student1.id,
        date: new Date("2026-02-06"),
        attendanceRate: "100%",
        progressSummary: "Hoàn thành bài tập database",
        assignmentData: { completed: 2, pending: 1, score: 92 },
        checklist: {
          tasks: ["Thiết kế ERD", "Viết schema", "Submit"],
          completed: [true, true, true],
        },
      },
      {
        studentId: student2.id,
        date: new Date("2026-02-05"),
        attendanceRate: "80%",
        progressSummary: "Đang học React Hooks",
        assignmentData: { completed: 0, pending: 3 },
        note: "Cần xem lại phần useEffect.",
      },
    ],
  })

  // =============================================
  // 15. CREATE SYSTEM ACTIVITY LOGS
  // =============================================
  console.log("📋 Creating activity logs...")

  await prisma.systemActivityLog.createMany({
    data: [
      {
        actorId: admin.id,
        action: LogAction.CREATE,
        entityType: EntityType.COURSE,
        entityId: courseNextJS.id,
        metadata: { courseName: "Fullstack Next.js 14 Ultimate" },
      },
      {
        actorId: teacher.id,
        action: LogAction.PUBLISH,
        entityType: EntityType.COURSE,
        entityId: courseNextJS.id,
        metadata: { status: "PUBLISHED" },
      },
      {
        actorId: student1.id,
        action: LogAction.ENROLL,
        entityType: EntityType.COURSE,
        entityId: courseNextJS.id,
        metadata: { studentName: "Nguyễn Văn An" },
      },
      {
        actorId: student1.id,
        action: LogAction.SUBMIT,
        entityType: EntityType.SUBMISSION,
        entityId: submission1.id,
        metadata: { assignmentTitle: "Quiz: Kiến thức Next.js cơ bản" },
      },
      {
        actorId: teacher.id,
        action: LogAction.GRADE,
        entityType: EntityType.SUBMISSION,
        entityId: submission1.id,
        metadata: { score: 80, maxScore: 100 },
      },
      {
        actorId: student1.id,
        action: LogAction.COMPLETE,
        entityType: EntityType.LESSON,
        entityId: lessonNextJS1_1.id,
        metadata: { lessonTitle: "Giới thiệu khóa học" },
      },
      {
        actorId: admin.id,
        action: LogAction.LOGIN,
        entityType: EntityType.USER,
        entityId: admin.id,
        metadata: { ip: "192.168.1.1", userAgent: "Chrome" },
      },
    ],
  })

  // =============================================
  // DONE
  // =============================================
  console.log("\n✅ Seed completed successfully!")
  console.log("=".repeat(50))
  console.log("📧 Accounts created:")
  console.log(`   Admin:    admin@agest.vn / ${DEFAULT_PASSWORD}`)
  console.log(`   Teacher:  teacher@agest.vn / ${DEFAULT_PASSWORD}`)
  console.log(`   Teacher2: teacher2@agest.vn / ${DEFAULT_PASSWORD}`)
  console.log(`   Student1: student01@agest.vn / ${DEFAULT_PASSWORD}`)
  console.log(`   Student2: student02@agest.vn / ${DEFAULT_PASSWORD}`)
  console.log(`   Student3: student03@agest.vn / ${DEFAULT_PASSWORD}`)
  console.log(`   Student4: student04@agest.vn / ${DEFAULT_PASSWORD}`)
  console.log(`   Student5: student05@agest.vn / ${DEFAULT_PASSWORD}`)
  console.log("=".repeat(50))
  console.log("📚 Courses: 5 (3 Published, 1 Draft, 1 Archived)")
  console.log("📖 Modules: 7 | Lessons: 20+")
  console.log("📝 Assignments: 4 | Questions: 9")
  console.log("👥 Enrollments: 9 | Submissions: 4")
  console.log("🏫 Class Sessions: 3 | Exams: 2")
  console.log("💬 Comments: 3 | Notifications: 5")
  console.log("=".repeat(50))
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
