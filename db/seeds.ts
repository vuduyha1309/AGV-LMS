import { SecurePassword } from "@blitzjs/auth/secure-password"
import { SubmissionStatus, UserRole } from "@prisma/client"
import db from "db"

const seed = async () => {
  const hashedPassword = await SecurePassword.hash("12345678")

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

  const submissionStatuses: Array<{
    status: SubmissionStatus
    grade?: number
    feedback?: string
  }> = [
    { status: SubmissionStatus.GRADED, grade: 85, feedback: "Great work! Well structured code." },
    { status: SubmissionStatus.SUBMITTED },
    { status: SubmissionStatus.GRADED, grade: 92, feedback: "Excellent implementation!" },
    { status: SubmissionStatus.PENDING },
    { status: SubmissionStatus.GRADED, grade: 78, feedback: "Good but needs refactoring." },
    { status: SubmissionStatus.SUBMITTED },
    { status: SubmissionStatus.GRADED, grade: 88 },
    { status: SubmissionStatus.LATE },
    { status: SubmissionStatus.GRADED, grade: 95, feedback: "Perfect solution!" },
    { status: SubmissionStatus.SUBMITTED },
  ]

  for (let i = 0; i < studentNames.length; i++) {
    const name = studentNames[i]
    const email = `student_${name.replace(/ /g, "_").toLowerCase()}_${Date.now()}_${i}@gmail.com`

    console.error(`[${i + 1}/${studentNames.length}] Creating: ${name}`)

    try {
      const student = await db.user.create({
        data: {
          email,
          hashedPassword,
          role: UserRole.STUDENT,
          name,
          image: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name.replace(/ /g, "")}`,
        },
      })

      const enrollment = await db.enrollment.create({
        data: {
          studentId: student.id,
          courseId: "course-005",
          progress: Math.floor(Math.random() * 101),
          enrollmentDate: new Date(2023, 9, 1),
          lastActiveAt: new Date(),
        },
      })

      const submissionData = submissionStatuses[i]
      const submittedAt = new Date("2023-11-14")
      submittedAt.setHours(Math.random() * 24)

      const submissionPayload: any = {
        assignmentId: "assignment-026",
        studentId: student.id,
        status: submissionData.status,
        score: submissionData.grade || null,
        feedback: submissionData.feedback || null,
        content: "function withAnalytics(Component) { ... }",
      }

      if (submissionData.status !== SubmissionStatus.PENDING) {
        submissionPayload.submittedAt = submittedAt
      }

      const submission = await db.submission.create({
        data: submissionPayload,
      })

      console.error(`  ✓ Submission: ${submission.id}`)
    } catch (error: any) {
      console.error(`  ❌ Error: ${error.message}`)
    }
  }

  console.error("\n✅ Seed completed!")
}

seed()
  .catch((e) => {
    console.error("Seed Error:", e)
    process.exit(1)
  })
  .finally(async () => {
    process.exit(0)
  })

export default seed
