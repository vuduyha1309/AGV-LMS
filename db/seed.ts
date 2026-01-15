import { PrismaClient } from "@prisma/client"
import bcrypt from "bcryptjs"

const prisma = new PrismaClient()

async function main() {
  console.log("🌱 Bắt đầu seeding dữ liệu...")

  // ========== USERS ==========
  console.log("📝 Tạo users...")

  // Teachers
  const teacher1 = await prisma.user.upsert({
    where: { email: "teacher1@example.com" },
    update: {},
    create: {
      email: "teacher1@example.com",
      name: "Nguyễn Văn A",
      role: "TEACHER",
      hashedPassword: await bcrypt.hash("password123", 10),
      bio: "Giảng viên chuyên về lập trình web",
      timezone: "ASIA_HO_CHI_MINH",
      language: "VI",
    },
  })

  const teacher2 = await prisma.user.upsert({
    where: { email: "teacher2@example.com" },
    update: {},
    create: {
      email: "teacher2@example.com",
      name: "Trần Thị B",
      role: "TEACHER",
      hashedPassword: await bcrypt.hash("password123", 10),
      bio: "Chuyên gia về Data Science",
      timezone: "ASIA_HO_CHI_MINH",
      language: "VI",
    },
  })

  // Students
  const student1 = await prisma.user.upsert({
    where: { email: "student1@example.com" },
    update: {},
    create: {
      email: "student1@example.com",
      name: "Lê Văn C",
      role: "STUDENT",
      hashedPassword: await bcrypt.hash("password123", 10),
      bio: "Sinh viên năm 2",
      timezone: "ASIA_HO_CHI_MINH",
      language: "VI",
    },
  })

  const student2 = await prisma.user.upsert({
    where: { email: "student2@example.com" },
    update: {},
    create: {
      email: "student2@example.com",
      name: "Phạm Thị D",
      role: "STUDENT",
      hashedPassword: await bcrypt.hash("password123", 10),
      bio: "Sinh viên năm 3",
      timezone: "ASIA_SINGAPORE",
      language: "EN",
    },
  })

  const student3 = await prisma.user.upsert({
    where: { email: "student3@example.com" },
    update: {},
    create: {
      email: "student3@example.com",
      name: "Hoàng Văn E",
      role: "STUDENT",
      hashedPassword: await bcrypt.hash("password123", 10),
      timezone: "ASIA_HO_CHI_MINH",
      language: "VI",
    },
  })

  console.log("✅ Users created")

  // ========== COURSES ==========
  console.log("📚 Tạo courses...")

  const course1 = await prisma.course.upsert({
    where: { id: "course-1" },
    update: {},
    create: {
      id: "course-1",
      title: "Lập Trình Web Với React",
      description: "Khóa học toàn diện về React từ cơ bản đến nâng cao",
      price: 99.99,
      duration: 120, // 120 minutes
      maxStudents: 50,
      status: "PUBLISHED",
      categoryType: "PROGRAMMING",
      level: "INTERMEDIATE",
      hasCertificate: true,
      teacherId: teacher1.id,
    },
  })

  const course2 = await prisma.course.upsert({
    where: { id: "course-2" },
    update: {},
    create: {
      id: "course-2",
      title: "Data Science Cơ Bản",
      description: "Học data science từ A-Z với Python",
      price: 149.99,
      duration: 180,
      maxStudents: 30,
      status: "PUBLISHED",
      categoryType: "DATA_SCIENCE",
      level: "BEGINNER",
      hasCertificate: true,
      teacherId: teacher2.id,
    },
  })

  console.log("✅ Courses created")

  // ========== MODULES ==========
  console.log("📖 Tạo modules...")

  const module1 = await prisma.module.create({
    data: {
      title: "Module 1: React Basics",
      courseId: course1.id,
      position: 1,
      isPublished: true,
    },
  })

  const module2 = await prisma.module.create({
    data: {
      title: "Module 2: State & Props",
      courseId: course1.id,
      position: 2,
      isPublished: true,
    },
  })

  const module3 = await prisma.module.create({
    data: {
      title: "Module 1: Python & Pandas",
      courseId: course2.id,
      position: 1,
      isPublished: true,
    },
  })

  console.log("✅ Modules created")

  // ========== ASSIGNMENTS ==========
  console.log("📋 Tạo assignments...")

  const assignment1 = await prisma.assignment.create({
    data: {
      title: "Quiz: React Hooks",
      description: "Kiểm tra hiểu biết về React Hooks",
      instructions: "Trả lời 10 câu hỏi trắc nghiệm trong 15 phút",
      duration: 15,
      maxScore: 100,
      assignmentStatus: "PUBLISHED",
      canSubmitLate: true,
      shouldRequireFileUpload: false,
      createdBy: teacher1.id,
      tags: ["react", "hooks", "quiz"],
    },
  })

  const assignment2 = await prisma.assignment.create({
    data: {
      title: "Project: Todo App",
      description: "Tạo một ứng dụng Todo bằng React",
      instructions:
        "Xây dựng một ứng dụng Todo với các tính năng: thêm, sửa, xóa, đánh dấu hoàn thành",
      duration: 120,
      maxScore: 100,
      assignmentStatus: "PUBLISHED",
      canSubmitLate: true,
      shouldRequireFileUpload: true,
      createdBy: teacher1.id,
      tags: ["react", "project", "beginner"],
    },
  })

  const assignment3 = await prisma.assignment.create({
    data: {
      title: "Quiz: Pandas Basics",
      description: "Kiểm tra hiểu biết về Pandas",
      instructions: "Trả lời 8 câu hỏi về pandas dataframe",
      duration: 20,
      maxScore: 100,
      assignmentStatus: "PUBLISHED",
      canSubmitLate: false,
      shouldRequireFileUpload: false,
      createdBy: teacher2.id,
      tags: ["pandas", "python", "data-science"],
    },
  })

  console.log("✅ Assignments created")

  // ========== ASSIGNMENT QUESTIONS ==========
  console.log("❓ Tạo assignment questions...")

  const question1 = await prisma.assignmentQuestion.create({
    data: {
      assignmentId: assignment1.id,
      question: "useState là gì trong React?",
      content: {
        type: "multiple_choice",
        options: {
          A: "Một hook để quản lý state trong functional components",
          B: "Một class component",
          C: "Một lifecycle method",
          D: "Một prop",
        },
      },
      answer: { correctOption: "A" },
    },
  })

  const question2 = await prisma.assignmentQuestion.create({
    data: {
      assignmentId: assignment1.id,
      question: "useEffect được sử dụng để làm gì?",
      content: {
        type: "multiple_choice",
        options: {
          A: "Xử lý side effects trong functional components",
          B: "Tạo state mới",
          C: "Định nghĩa props",
          D: "Rendering components",
        },
      },
      answer: { correctOption: "A" },
    },
  })

  const question3 = await prisma.assignmentQuestion.create({
    data: {
      assignmentId: assignment3.id,
      question: "_______ được sử dụng để đọc dữ liệu từ CSV trong Pandas",
      content: {
        type: "fill_blank",
        blank: "pd.read_csv()",
      },
      answer: { correctAnswer: "pd.read_csv()" },
    },
  })

  console.log("✅ Assignment questions created")

  // ========== LESSONS ==========
  console.log("🎓 Tạo lessons...")

  const lesson1 = await prisma.lesson.create({
    data: {
      title: "Giới thiệu React",
      description: "Bài học giới thiệu về React framework",
      moduleId: module1.id,
      position: 1,
      isPublished: true,
      type: "VIDEO",
      videoUrl: "https://example.com/video1",
      duration: 15,
      assignmentId: assignment1.id,
    },
  })

  const lesson2 = await prisma.lesson.create({
    data: {
      title: "JSX Basics",
      description: "Tìm hiểu về JSX",
      moduleId: module1.id,
      position: 2,
      isPublished: true,
      type: "TEXT",
      content: "<h2>JSX là gì?</h2><p>JSX cho phép viết HTML trong JavaScript...</p>",
    },
  })

  const lesson3 = await prisma.lesson.create({
    data: {
      title: "Components & Props",
      description: "Học về Components và Props",
      moduleId: module2.id,
      position: 1,
      isPublished: true,
      type: "VIDEO",
      videoUrl: "https://example.com/video2",
      duration: 20,
    },
  })

  const lesson4 = await prisma.lesson.create({
    data: {
      title: "Todo App Project",
      description: "Xây dựng một ứng dụng Todo",
      moduleId: module2.id,
      position: 2,
      isPublished: true,
      type: "ASSIGNMENT",
      assignmentId: assignment2.id,
    },
  })

  const lesson5 = await prisma.lesson.create({
    data: {
      title: "Giới thiệu Pandas",
      description: "Khám phá thư viện Pandas",
      moduleId: module3.id,
      position: 1,
      isPublished: true,
      type: "VIDEO",
      videoUrl: "https://example.com/video3",
      duration: 18,
      assignmentId: assignment3.id,
    },
  })

  console.log("✅ Lessons created")

  // ========== ENROLLMENTS ==========
  console.log("📌 Tạo enrollments...")

  const enrollment1 = await prisma.enrollment.create({
    data: {
      studentId: student1.id,
      courseId: course1.id,
      progress: 50,
    },
  })

  const enrollment2 = await prisma.enrollment.create({
    data: {
      studentId: student2.id,
      courseId: course1.id,
      progress: 75,
    },
  })

  const enrollment3 = await prisma.enrollment.create({
    data: {
      studentId: student3.id,
      courseId: course1.id,
      progress: 25,
    },
  })

  const enrollment4 = await prisma.enrollment.create({
    data: {
      studentId: student1.id,
      courseId: course2.id,
      progress: 30,
    },
  })

  const enrollment5 = await prisma.enrollment.create({
    data: {
      studentId: student2.id,
      courseId: course2.id,
      progress: 60,
    },
  })

  console.log("✅ Enrollments created")

  // ========== USER PROGRESS ==========
  console.log("📊 Tạo user progress...")

  await prisma.userProgress.create({
    data: {
      studentId: student1.id,
      lessonId: lesson1.id,
      isCompleted: true,
      completedAt: new Date(),
    },
  })

  await prisma.userProgress.create({
    data: {
      studentId: student1.id,
      lessonId: lesson2.id,
      isCompleted: true,
      completedAt: new Date(),
    },
  })

  await prisma.userProgress.create({
    data: {
      studentId: student2.id,
      lessonId: lesson1.id,
      isCompleted: true,
      completedAt: new Date(),
    },
  })

  await prisma.userProgress.create({
    data: {
      studentId: student2.id,
      lessonId: lesson2.id,
      isCompleted: true,
      completedAt: new Date(),
    },
  })

  await prisma.userProgress.create({
    data: {
      studentId: student2.id,
      lessonId: lesson3.id,
      isCompleted: true,
      completedAt: new Date(),
    },
  })

  console.log("✅ User progress created")

  // ========== SUBMISSIONS ==========
  console.log("📤 Tạo submissions...")

  const submission1 = await prisma.submission.create({
    data: {
      assignmentId: assignment1.id,
      studentId: student1.id,
      lessonId: lesson1.id,
      score: 85,
      feedback: "Tốt, bạn hiểu rõ các khái niệm cơ bản",
      status: "GRADED",
      gradedAt: new Date(),
    },
  })

  const submission2 = await prisma.submission.create({
    data: {
      assignmentId: assignment1.id,
      studentId: student2.id,
      lessonId: lesson1.id,
      score: 95,
      feedback: "Xuất sắc! Bạn nắm vững kiến thức",
      status: "GRADED",
      gradedAt: new Date(),
    },
  })

  const submission3 = await prisma.submission.create({
    data: {
      assignmentId: assignment2.id,
      studentId: student1.id,
      lessonId: lesson4.id,
      status: "SUBMITTED",
    },
  })

  const submission4 = await prisma.submission.create({
    data: {
      assignmentId: assignment3.id,
      studentId: student1.id,
      lessonId: lesson5.id,
      score: 80,
      feedback: "Tốt, cần cải thiện phần xử lý dữ liệu",
      status: "GRADED",
      gradedAt: new Date(),
    },
  })

  console.log("✅ Submissions created")

  // ========== SUBMISSION ANSWERS ==========
  console.log("💬 Tạo submission answers...")

  await prisma.submissionAnswer.create({
    data: {
      submissionId: submission1.id,
      assignmentQuestionId: question1.id,
      answer: { studentOption: "A" },
    },
  })

  await prisma.submissionAnswer.create({
    data: {
      submissionId: submission1.id,
      assignmentQuestionId: question2.id,
      answer: { studentOption: "A" },
    },
  })

  await prisma.submissionAnswer.create({
    data: {
      submissionId: submission2.id,
      assignmentQuestionId: question1.id,
      answer: { studentOption: "A" },
    },
  })

  await prisma.submissionAnswer.create({
    data: {
      submissionId: submission2.id,
      assignmentQuestionId: question2.id,
      answer: { studentOption: "A" },
    },
  })

  await prisma.submissionAnswer.create({
    data: {
      submissionId: submission4.id,
      assignmentQuestionId: question3.id,
      answer: { studentAnswer: "pd.read_csv()" },
    },
  })

  console.log("✅ Submission answers created")

  // ========== CLASS SESSIONS ==========
  console.log("🏫 Tạo class sessions...")

  const classSession1 = await prisma.classSession.create({
    data: {
      title: "React Basics - Lớp học trực tuyến",
      description: "Buổi học trực tuyến về React cơ bản",
      courseId: course1.id,
      startTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
      endTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000 + 60 * 60 * 1000),
      location: "Zoom Room 001",
      type: "LECTURE",
      instructorId: teacher1.id,
    },
  })

  const classSession2 = await prisma.classSession.create({
    data: {
      title: "Project Discussion",
      description: "Thảo luận về dự án Todo App",
      courseId: course1.id,
      startTime: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
      endTime: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000 + 90 * 60 * 1000),
      location: "Zoom Room 002",
      type: "TUTORIAL",
      instructorId: teacher1.id,
    },
  })

  console.log("✅ Class sessions created")

  // ========== ATTENDANCES ==========
  console.log("✔️ Tạo attendances...")

  await prisma.attendance.create({
    data: {
      userId: student1.id,
      classSessionId: classSession1.id,
      status: "PRESENT",
    },
  })

  await prisma.attendance.create({
    data: {
      userId: student2.id,
      classSessionId: classSession1.id,
      status: "PRESENT",
    },
  })

  await prisma.attendance.create({
    data: {
      userId: student3.id,
      classSessionId: classSession1.id,
      status: "ABSENT",
      note: "Vắng không phép",
    },
  })

  console.log("✅ Attendances created")

  // ========== NOTIFICATIONS ==========
  console.log("🔔 Tạo notifications...")

  await prisma.notification.create({
    data: {
      userId: student1.id,
      courseId: course1.id,
      type: "COURSE_UPDATE",
      title: "Khóa học mới được cập nhật",
      message: "Giáo viên vừa cập nhật bài học mới trong khóa học Lập trình React",
      isRead: false,
    },
  })

  await prisma.notification.create({
    data: {
      userId: student1.id,
      submissionId: submission1.id,
      senderId: teacher1.id,
      type: "ASSIGNMENT_GRADED",
      title: "Bài tập của bạn đã được chấm điểm",
      message: 'Bài tập "Quiz: React Hooks" của bạn đã được giáo viên chấm điểm. Điểm: 85/100',
      isRead: false,
    },
  })

  console.log("✅ Notifications created")

  // ========== COMMENTS ==========
  console.log("💭 Tạo comments...")

  const comment1 = await prisma.comment.create({
    data: {
      content: "Bài học này rất hay! Tôi học được rất nhiều từ useState",
      userId: student1.id,
      moduleId: module1.id,
    },
  })

  await prisma.comment.create({
    data: {
      content: "Cảm ơn bạn! Tiếp tục cố gắng nhé 👍",
      userId: teacher1.id,
      moduleId: module1.id,
      parentId: comment1.id,
    },
  })

  await prisma.comment.create({
    data: {
      content: "Có ai có thể giải thích thêm về useEffect không?",
      userId: student2.id,
      moduleId: module1.id,
    },
  })

  console.log("✅ Comments created")

  // ========== COMMENT LIKES ==========
  console.log("👍 Tạo comment likes...")

  await prisma.commentLike.create({
    data: {
      commentId: comment1.id,
      userId: student2.id,
    },
  })

  console.log("✅ Comment likes created")

  console.log("✨ Seeding hoàn tất thành công!")
}

main()
  .catch((e) => {
    console.error("❌ Lỗi trong quá trình seeding:", e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
