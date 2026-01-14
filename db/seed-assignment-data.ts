/* eslint-disable */
// @ts-nocheck
import { SecurePassword } from "@blitzjs/auth/secure-password.js"
import {
  CategoryType,
  CourseLevel,
  CourseStatus,
  LessonType,
  PrismaClient,
  SubmissionStatus,
  UserRole,
} from "@prisma/client"

const prisma = new PrismaClient()
const DEFAULT_PASSWORD = "12345678"

const ASSIGNMENT_ID = "e52b7bcf-3349-435c-8a1a-12c00be1f146"

const seed = async () => {
  console.log("🌱 Seeding data for existing assignment...")

  try {
    // Check if assignment exists
    const assignment = await prisma.assignment.findUnique({
      where: { id: ASSIGNMENT_ID },
    })

    if (!assignment) {
      console.error("❌ Assignment not found with ID:", ASSIGNMENT_ID)
      process.exit(1)
    }

    console.log("✅ Found assignment:", assignment.title)

    const hashedPassword = await SecurePassword.hash(DEFAULT_PASSWORD)

    // 1. Create or get teacher
    let teacher = await prisma.user.findUnique({
      where: { email: "teacher@example.com" },
    })

    if (!teacher) {
      teacher = await prisma.user.create({
        data: {
          email: "teacher@example.com",
          name: "Thầy Giáo",
          role: UserRole.TEACHER,
          hashedPassword,
          image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Teacher",
          notificationSetting: { create: {} },
        },
      })
      console.log("✅ Created teacher:", teacher.email)
    }

    // 2. Update assignment createdBy if not set
    if (!assignment.createdBy) {
      await prisma.assignment.update({
        where: { id: ASSIGNMENT_ID },
        data: { createdBy: teacher.id },
      })
      console.log("✅ Updated assignment createdBy")
    }

    // 3. Create course
    const course = await prisma.course.create({
      data: {
        title: "Web Development Fundamentals",
        description: "Learn the basics of web development",
        imageUrl: "https://picsum.photos/seed/webdev/800/600",
        status: CourseStatus.PUBLISHED,
        categoryType: CategoryType.PROGRAMMING,
        level: CourseLevel.BEGINNER,
        teacherId: teacher.id,
        maxStudents: 50,
      },
    })
    console.log("✅ Created course:", course.title)

    // 4. Create module
    const module = await prisma.module.create({
      data: {
        title: "Module 1: Foundations",
        courseId: course.id,
        position: 1,
        isPublished: true,
      },
    })
    console.log("✅ Created module:", module.title)

    // 5. Create lesson linked to assignment
    const lesson = await prisma.lesson.create({
      data: {
        title: "Assignment Lesson",
        description: "This lesson contains the assignment",
        moduleId: module.id,
        position: 1,
        isPublished: true,
        type: LessonType.ASSIGNMENT,
        assignmentId: ASSIGNMENT_ID,
      },
    })
    console.log("✅ Created lesson:", lesson.title)

    // 6. Create students
    const studentEmails = [
      "student1@example.com",
      "student2@example.com",
      "student3@example.com",
      "student4@example.com",
      "student5@example.com",
    ]

    const students = []
    for (const email of studentEmails) {
      let student = await prisma.user.findUnique({
        where: { email },
      })

      if (!student) {
        student = await prisma.user.create({
          data: {
            email,
            name: `Student ${students.length + 1}`,
            role: UserRole.STUDENT,
            hashedPassword,
            image: `https://api.dicebear.com/7.x/avataaars/svg?seed=Student${students.length}`,
            notificationSetting: { create: {} },
          },
        })
      }
      students.push(student)
    }
    console.log(`✅ Created/found ${students.length} students`)

    // 7. Enroll students in course
    for (const student of students) {
      const existingEnrollment = await prisma.enrollment.findUnique({
        where: {
          studentId_courseId: {
            studentId: student.id,
            courseId: course.id,
          },
        },
      })

      if (!existingEnrollment) {
        await prisma.enrollment.create({
          data: {
            studentId: student.id,
            courseId: course.id,
          },
        })
      }
    }
    console.log("✅ Enrolled students in course")

    // 8. Create submissions for students
    const submissionStatuses = [
      SubmissionStatus.SUBMITTED,
      SubmissionStatus.GRADED,
      SubmissionStatus.SUBMITTED,
    ]

    for (let i = 0; i < students.length; i++) {
      const student = students[i]
      const status = submissionStatuses[i % submissionStatuses.length]

      const existingSubmission = await prisma.submission.findFirst({
        where: {
          assignmentId: ASSIGNMENT_ID,
          studentId: student.id,
        },
      })

      if (!existingSubmission) {
        const submission = await prisma.submission.create({
          data: {
            assignmentId: ASSIGNMENT_ID,
            studentId: student.id,
            lessonId: lesson.id,
            status,
            score: status === SubmissionStatus.GRADED ? Math.random() * 100 : null,
            feedback: status === SubmissionStatus.GRADED ? "Good work!" : null,
            submittedAt: new Date(),
            gradedAt: status === SubmissionStatus.GRADED ? new Date() : null,
          },
        })
        console.log(`✅ Created submission for ${student.name}`)
      }
    }

    console.log("\n✨ Seeding completed successfully!")
    console.log(`- Teacher: ${teacher.email}`)
    console.log(`- Course: ${course.title}`)
    console.log(`- Module: ${module.title}`)
    console.log(`- Lesson: ${lesson.title}`)
    console.log(`- Students enrolled: ${students.length}`)
    console.log(`- Assignment: ${assignment.title}`)
  } catch (error) {
    console.error("❌ Seeding error:", error)
    process.exit(1)
  } finally {
    await prisma.$disconnect()
  }
}

seed()
