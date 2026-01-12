import {
  AssignmentStatus,
  AssignmentType,
  PrismaClient,
  SubmissionStatus,
  UserRole,
} from "@prisma/client"
const prisma = new PrismaClient()
// eslint-disable-next-line max-lines-per-function
const seed = async () => {
  // 1. Clean up old data
  await prisma.submission.deleteMany()
  await prisma.assignment.deleteMany()
  await prisma.enrollment.deleteMany()
  await prisma.lesson.deleteMany()
  await prisma.module.deleteMany()
  await prisma.course.deleteMany()
  await prisma.user.deleteMany()

  // 2. Create hashed password
  const hashedPassword =
    "JGFyZ29uMmlkJHY9MTkkbT02NTUzNix0PTIscD0xJHFBaU8rRHA0MmZCUGVZV3d2RnVBdHckSnhmZTR1NTc1amxkTkY3Y2RNaWloVlFNQ1F2eDVNVXk0cEpQR0Nta0Z4WQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA="
  // 3. Create Teacher
  const teacher = await prisma.user.create({
    data: {
      email: "teacher@gmail.com",
      hashedPassword,
      role: UserRole.TEACHER,
      name: "Teacher Demo",
      bio: "Giảng viên lập trình Fullstack",
    },
  })

  // 4. Create Course
  const course = await prisma.course.create({
    data: {
      title: "Next.js Fullstack (AGV)",
      description: "Khóa học đào tạo từ cơ bản đến nâng cao.",
      teacherId: teacher.id,
      price: 0,
      imageUrl: "https://i.ytimg.com/vi/b7NrCvUFPAI/maxresdefault.jpg",
      status: "PUBLISHED",
    },
  })

  // 5. Create 5 Assignments (shared, independent)
  const assignmentData = [
    { title: "Build a HOC for Analytics", type: AssignmentType.ESSAY, duration: 120 },
    { title: "Custom Hook Implementation", type: AssignmentType.ESSAY, duration: 90 },
    { title: "React Context Quiz", type: AssignmentType.QUIZ, duration: 30 },
    { title: "State Management Practice", type: AssignmentType.ESSAY, duration: 60 },
    { title: "API Integration Test", type: AssignmentType.QUIZ, duration: 45 },
  ]

  const assignments = await Promise.all(
    assignmentData.map((data) =>
      prisma.assignment.create({
        data: {
          title: data.title,
          description: `Mô tả cho bài tập: ${data.title}`,
          duration: data.duration,
          maxScore: 100,
          assignmentType: data.type,
          assignmentStatus: AssignmentStatus.PUBLISHED,
          tags: ["React", "Next.js"],
        },
      })
    )
  )

  // 6. Create Module with Lessons (linked to assignments)
  // eslint-disable-next-line @next/next/no-assign-module-variable
  const module = await prisma.module.create({
    data: {
      title: "Module 1: React Patterns",
      courseId: course.id,
      position: 1,
      isPublished: true,
    },
  })

  // Create lessons linked to assignments
  const lessons = await Promise.all(
    assignments.map((assignment, index) =>
      prisma.lesson.create({
        data: {
          title: assignment.title,
          moduleId: module.id,
          position: index + 1,
          isPublished: true,
          type: assignment.assignmentType === AssignmentType.QUIZ ? "QUIZ" : "ASSIGNMENT",
          assignmentId: assignment.id,
        },
      })
    )
  )

  // 7. Create Student list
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

  const students: { id: string }[] = []

  // 8. Loop to create Students & Enrollments
  for (const name of studentNames) {
    const student = await prisma.user.create({
      data: {
        email: `student_${Math.floor(Math.random() * 10000)}@gmail.com`,
        hashedPassword,
        role: UserRole.STUDENT,
        name: name,
        image: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name.replace(/ /g, "")}`,
      },
    })

    students.push(student)

    const randomProgress = Math.floor(Math.random() * 101)
    const randomDate = new Date()
    randomDate.setDate(randomDate.getDate() - Math.floor(Math.random() * 30))

    await prisma.enrollment.create({
      data: {
        studentId: student.id,
        courseId: course.id,
        progress: randomProgress,
        enrollmentDate: new Date(2023, 9, 1),
        lastActiveAt: randomDate,
      },
    })
  }

  // 9. Create Submissions for gradebook
  const submissionStatuses = [
    SubmissionStatus.SUBMITTED,
    SubmissionStatus.GRADED,
    SubmissionStatus.PENDING,
  ]

  for (const lesson of lessons) {
    // Each lesson gets submissions from random students
    const randomStudentCount = Math.floor(Math.random() * 8) + 3 // 3-10 submissions

    for (let i = 0; i < randomStudentCount && i < students.length; i++) {
      const student = students[i]!
      const status = submissionStatuses[Math.floor(Math.random() * submissionStatuses.length)]!
      const score = status === SubmissionStatus.GRADED ? Math.floor(Math.random() * 40) + 60 : null // 60-100

      await prisma.submission.create({
        data: {
          assignmentId: lesson.assignmentId!,
          studentId: student.id,
          lessonId: lesson.id,
          status,
          score,
          feedback: score ? "Làm tốt lắm!" : null,
          submittedAt: new Date(),
          gradedAt: score ? new Date() : null,
        },
      })
    }
  }

  console.log("✅ Seed completed!")
  console.log(`- 1 Teacher`)
  console.log(`- ${students.length} Students`)
  console.log(`- 1 Course with ${lessons.length} assignment lessons`)
  console.log(`- ${assignments.length} Assignments`)
  console.log(`- Submissions created for gradebook testing`)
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
