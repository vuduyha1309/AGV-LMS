"use server"

import { resolver } from "@blitzjs/rpc"
import db from "db"
import { z } from "zod"

const GetStudentAssignmentsSchema = z.object({
  studentId: z.string().min(1, "Student ID is required"),
})

interface StudentAssignmentResult {
  id: string
  title: string
  duration: number | null
  assignmentStatus: string
  lessonId: string | null
  moduleTitle: string
  courseTitle: string
  submission?: {
    id: string
    status: string
    score: number | null
    submittedAt: Date
  }
}

interface StudentAssignmentStatsResult {
  assignments: StudentAssignmentResult[]
  total: number
  submitted: number
  pending: number
  graded: number
}

type GetStudentAssignmentsInput = z.infer<typeof GetStudentAssignmentsSchema>

async function getEnrolledCoursesWithTitles(studentId: string) {
  const enrollments = await db.enrollment.findMany({
    where: { studentId },
    select: {
      courseId: true,
      course: {
        select: {
          id: true,
          title: true,
        },
      },
    },
  })

  return {
    courseIds: enrollments.map((e) => e.courseId),
    courseMap: new Map(enrollments.map((e) => [e.courseId, e.course.title])),
  }
}

async function getModulesAndLessons(courseIds: string[]) {
  const modules = await db.module.findMany({
    where: {
      courseId: { in: courseIds },
      isPublished: true,
    },
    select: {
      id: true,
      title: true,
      courseId: true,
    },
  })

  const lessons = await db.lesson.findMany({
    where: {
      moduleId: { in: modules.map((m) => m.id) },
      isPublished: true,
    },
    select: {
      id: true,
      assignmentId: true,
      moduleId: true,
    },
  })

  const assignmentIds: string[] = []
  lessons.forEach((lesson) => {
    if (lesson.assignmentId) {
      assignmentIds.push(lesson.assignmentId)
    }
  })

  return { modules, lessons, assignmentIds }
}

async function getAssignmentsAndSubmissions(studentId: string, assignmentIds: string[]) {
  const assignments = await db.assignment.findMany({
    where: {
      id: { in: assignmentIds },
      assignmentStatus: "PUBLISHED",
    },
    select: {
      id: true,
      title: true,
      duration: true,
      assignmentStatus: true,
    },
  })

  const submissions = await db.submission.findMany({
    where: {
      studentId,
      assignmentId: { in: assignmentIds },
    },
    select: {
      id: true,
      assignmentId: true,
      status: true,
      score: true,
      submittedAt: true,
    },
  })

  return { assignments, submissions }
}

function buildAssignmentResults(
  assignments: Awaited<ReturnType<typeof getAssignmentsAndSubmissions>>["assignments"],
  submissions: Awaited<ReturnType<typeof getAssignmentsAndSubmissions>>["submissions"],
  lessons: Awaited<ReturnType<typeof getModulesAndLessons>>["lessons"],
  modules: Awaited<ReturnType<typeof getModulesAndLessons>>["modules"],
  courseMap: Map<string, string>
): StudentAssignmentResult[] {
  return assignments.map((assignment) => {
    const lesson = lessons.find((l) => l.assignmentId === assignment.id)
    const foundModule = lesson ? modules.find((m) => m.id === lesson.moduleId) : null
    const courseTitle = foundModule ? courseMap.get(foundModule.courseId) : "Unknown Course"

    const submission = submissions.find((s) => s.assignmentId === assignment.id)

    return {
      id: assignment.id,
      title: assignment.title,
      duration: assignment.duration,
      assignmentStatus: assignment.assignmentStatus,
      lessonId: lesson?.id || null,
      moduleTitle: foundModule?.title || "Unknown Module",
      courseTitle: courseTitle || "Unknown Course",
      submission: submission
        ? {
            id: submission.id,
            status: submission.status,
            score: submission.score,
            submittedAt: submission.submittedAt,
          }
        : undefined,
    }
  })
}

async function getStudentAssignmentsLogic(
  studentId: string
): Promise<StudentAssignmentStatsResult> {
  // 1. Get enrolled courses
  const { courseIds, courseMap } = await getEnrolledCoursesWithTitles(studentId)

  if (courseIds.length === 0) {
    return {
      assignments: [],
      total: 0,
      submitted: 0,
      pending: 0,
      graded: 0,
    }
  }

  // 2. Get modules and lessons
  const { modules, lessons, assignmentIds } = await getModulesAndLessons(courseIds)

  if (assignmentIds.length === 0) {
    return {
      assignments: [],
      total: 0,
      submitted: 0,
      pending: 0,
      graded: 0,
    }
  }

  // 3. Get assignments and submissions
  const { assignments, submissions } = await getAssignmentsAndSubmissions(studentId, assignmentIds)

  // 4. Build results
  const assignmentResults = buildAssignmentResults(
    assignments,
    submissions,
    lessons,
    modules,
    courseMap
  )

  // 5. Calculate stats
  const submitted = assignmentResults.filter((a) => a.submission).length
  const graded = assignmentResults.filter((a) => a.submission?.status === "GRADED").length
  const pending = assignmentResults.filter((a) => !a.submission).length

  return {
    assignments: assignmentResults,
    total: assignmentResults.length,
    submitted,
    pending,
    graded,
  }
}

export default resolver.pipe(
  resolver.zod(GetStudentAssignmentsSchema),
  resolver.authorize(),
  async (input: GetStudentAssignmentsInput) => {
    return getStudentAssignmentsLogic(input.studentId)
  }
)

export type StudentAssignmentStats = Awaited<ReturnType<typeof getStudentAssignmentsLogic>>
