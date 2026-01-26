import { EnrollmentWithDetails } from "@/lib/types/prisma.types"
import { resolver } from "@blitzjs/rpc"
import { NotFoundError } from "blitz"
import db from "db"
import { z } from "zod"

const GetStudentLearningDetailsSchema = z.object({
  studentId: z.string(),
})

export default resolver.pipe(
  resolver.authorize(),
  resolver.zod(GetStudentLearningDetailsSchema),
  async ({ studentId }) => {
    // 1. Fetch Student & Enrollments
    const student = await db.user.findFirst({
      where: { id: studentId },
      include: {
        enrollments: {
          include: {
            course: {
              include: {
                modules: {
                  include: {
                    lessons: {
                      include: {
                        userProgress: { where: { studentId } },
                        assignment: {
                          include: {
                            submissions: { where: { studentId } },
                          },
                        },
                      },
                      orderBy: { position: "asc" },
                    },
                  },
                  orderBy: { position: "asc" },
                },
              },
            },
          },
        },
      },
    })

    if (!student) throw new NotFoundError("Student not found")

    // 2. Fetch SystemActivityLog
    const activityLogs = await db.systemActivityLog.findMany({
      where: { actorId: studentId },
      orderBy: { createdAt: "desc" },
      take: 20,
      select: {
        id: true,
        action: true,
        entityType: true,
        entityId: true,
        createdAt: true,
        metadata: true,
      },
    })

    const coursesData = mapStudentCoursesData(student.enrollments)

    return {
      student: {
        id: student.id,
        name: student.name,
        email: student.email,
        image: student.image,
      },
      courses: coursesData,
      activityLogs,
    }
  }
)

interface AssignmentDetail {
  id: string
  title: string
  maxScore: number
  deadline: Date | null
  score: number | null
  status: string
  feedback: string | null
  submittedAt: Date | null
}

/**
 * Maps DB enrollment data to structured course learning details for UI
 */
function mapStudentCoursesData(enrollments: EnrollmentWithDetails[]) {
  return enrollments.map((enrollment) => {
    const course = enrollment.course
    let courseTotalLessons = 0
    let courseCompletedLessons = 0
    const allAssignments: AssignmentDetail[] = []

    const modules = course.modules.map((module) => {
      const totalLessons = module.lessons.length
      const completedLessons = module.lessons.filter(
        (l) => l.userProgress.length > 0 && l.userProgress[0].isCompleted
      ).length

      courseTotalLessons += totalLessons
      courseCompletedLessons += completedLessons

      module.lessons.forEach((lesson) => {
        if (lesson.assignment) {
          const submission =
            lesson.assignment.submissions.length > 0 ? lesson.assignment.submissions[0] : null

          allAssignments.push({
            id: lesson.assignment.id,
            title: lesson.assignment.title ?? "",
            maxScore: lesson.assignment.maxScore,
            deadline: null,
            score: submission?.score || null,
            status: submission?.status || "PENDING",
            feedback: submission?.feedback || null,
            submittedAt: submission?.submittedAt || null,
          })
        }
      })

      return {
        id: module.id,
        title: module.title,
        totalLessons,
        completedLessons,
        isCompleted: totalLessons > 0 && completedLessons === totalLessons,
        progress: totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0,
      }
    })

    const totalProgress =
      courseTotalLessons > 0 ? Math.round((courseCompletedLessons / courseTotalLessons) * 100) : 0

    return {
      id: course.id,
      title: course.title,
      enrollmentDate: enrollment.enrollmentDate,
      lastActiveAt: enrollment.lastActiveAt,
      totalProgress,
      modules,
      assignments: allAssignments,
      stats: {
        totalModules: modules.length,
        completedModules: modules.filter((m) => m.progress === 100).length,
        avgScore: 0,
      },
    }
  })
}
