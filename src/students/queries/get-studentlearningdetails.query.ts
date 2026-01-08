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
                      },
                      orderBy: { position: "asc" },
                    },
                  },
                  orderBy: { position: "asc" },
                },
                assignments: {
                  include: {
                    submissions: { where: { studentId } },
                  },
                },
              },
            },
          },
        },
      },
    })

    if (!student) throw new NotFoundError("Student not found")

    // 2. Transform dữ liệu
    const coursesData = student.enrollments.map((enrollment) => {
      const course = enrollment.course
      // Tính toán tiến độ
      let courseTotalLessons = 0
      let courseCompletedLessons = 0

      const modules = course.modules.map((module) => {
        const totalLessons = module.lessons.length
        const completedLessons = module.lessons.filter(
          (lesson) => lesson.userProgress.length > 0 && lesson.userProgress[0]?.isCompleted
        ).length

        courseTotalLessons += totalLessons
        courseCompletedLessons += completedLessons

        return {
          id: module.id,
          title: module.title,
          totalLessons,
          completedLessons,
          isCompleted: totalLessons > 0 && completedLessons === totalLessons,
          progress: totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0,
        }
      })

      const calculatedTotalProgress =
        courseTotalLessons > 0 ? Math.round((courseCompletedLessons / courseTotalLessons) * 100) : 0

      // Xử lý Assignment
      const assignments = course.assignments.map((assignment) => {
        const submission = assignment.submissions[0]
        return {
          id: assignment.id,
          title: assignment.title,
          maxScore: assignment.maxScore,
          deadline: assignment.deadline,
          score: submission?.score || null,
          status: submission?.status || "PENDING",
          feedback: submission?.feedback,
          submittedAt: submission?.submittedAt,
        }
      })

      return {
        id: course.id,
        title: course.title,
        enrollmentDate: enrollment.enrollmentDate,
        lastActiveAt: enrollment.lastActiveAt,
        totalProgress: calculatedTotalProgress,
        modules,
        assignments,
        stats: {
          totalModules: modules.length,
          completedModules: modules.filter((m) => m.progress === 100).length,
          avgScore: 0, // Tạm tính đơn giản
        },
      }
    })

    return {
      student: {
        id: student.id,
        name: student.name,
        email: student.email,
        image: student.image,
      },
      courses: coursesData,
    }
  }
)
