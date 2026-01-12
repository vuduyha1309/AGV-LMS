import { PrismaClient, SubmissionStatus, UserRole } from "@prisma/client"
import { hash } from "bcryptjs"

const prisma = new PrismaClient()

async function main() {
  console.log("🌱 Starting seeding submissions...")

  const assignmentId = "f9dcab1d-8a94-4ec8-be3c-da2631c0d8e0"
  const defaultPassword = "Duyha123"
  const hashedPassword = await hash(defaultPassword, 10)

  // Create students
  const student1 = await prisma.user.upsert({
    where: { email: "student1@example.com" },
    update: {},
    create: {
      email: "student1@example.com",
      name: "Sinh viên 1",
      role: UserRole.STUDENT,
      image: "https://i.pravatar.cc/150?u=student1",
      hashedPassword,
    },
  })

  const student2 = await prisma.user.upsert({
    where: { email: "student2@example.com" },
    update: {},
    create: {
      email: "student2@example.com",
      name: "Sinh viên 2",
      role: UserRole.STUDENT,
      image: "https://i.pravatar.cc/150?u=student2",
      hashedPassword,
    },
  })

  console.log(`👤 Students created: ${student1.name}, ${student2.name}`)
  console.log(`🔐 Default password: ${defaultPassword}`)

  // Get assignment questions
  const questions = await prisma.assignmentQuestion.findMany({
    where: { assignmentId },
  })

  console.log(`📝 Found ${questions.length} questions for assignment`)

  // Create submissions
  if (questions.length > 0) {
    const submission1 = await prisma.submission.create({
      data: {
        assignmentId,
        studentId: student1.id,
        status: SubmissionStatus.SUBMITTED,
        answers: {
          create: questions.map((q) => ({
            assignmentQuestionId: q.id,
            answer: { selectedAnswer: "A" },
          })),
        },
      },
    })

    const submission2 = await prisma.submission.create({
      data: {
        assignmentId,
        studentId: student2.id,
        status: SubmissionStatus.SUBMITTED,
        answers: {
          create: questions.map((q) => ({
            assignmentQuestionId: q.id,
            answer: { selectedAnswer: "B" },
          })),
        },
      },
    })

    console.log(`📤 Submissions created: ${submission1.id}, ${submission2.id}`)
  }

  console.log("✅ Seeding finished.")
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
