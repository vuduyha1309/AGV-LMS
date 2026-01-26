import { EnrollStudentsSchema } from "@/app/(dashboard)/data/schema"
import { ENROLLMENT_CONSTANTS } from "@/lib/constants/enrollment.constants"
import { logActivity } from "@/lib/helpers/activity-log"
import { EnrollmentService } from "@/lib/hooks/services/enrollment.service"
import { resolver } from "@blitzjs/rpc"
import db, { EntityType, LogAction, UserRole } from "db"
import { enrollmentMailer } from "mailers/enrollment.mailer"

export default resolver.pipe(
  resolver.authorize(UserRole.TEACHER),
  resolver.zod(EnrollStudentsSchema),

  async ({ courseId, studentIds }, ctx) => {
    const teacherId = ctx.session.userId as string

    // 1. Primary logical operation via Service (Scheduling + DB Records)
    const { count, courseTitle } = await EnrollmentService.enrollStudents(
      courseId,
      studentIds,
      teacherId
    )

    // 2. Fetch data for Side Effects (Emails)
    const [students, courseData, teacher] = await Promise.all([
      db.user.findMany({
        where: { id: { in: studentIds } },
        select: { id: true, email: true, name: true },
      }),
      db.course.findUnique({
        where: { id: courseId },
        select: { description: true },
      }),
      db.user.findUnique({
        where: { id: teacherId },
        select: { name: true },
      }),
    ])

    // 3. Non-blocking Side Effects (Emails & Logs)
    Promise.all(
      students.map((student) =>
        enrollmentMailer({
          to: student.email,
          studentName: student.name || ENROLLMENT_CONSTANTS.DEFAULTS.STUDENT_NAME,
          teacherName: teacher?.name || ENROLLMENT_CONSTANTS.DEFAULTS.TEACHER_NAME,
          courseName: courseTitle,
          courseDescription: courseData?.description || "",
          courseId,
        }).send()
      )
    ).catch((err) => console.error("Failed to send enrollment emails:", err))

    logActivity({
      actorId: teacherId,
      action: LogAction.UPDATE,
      entityType: EntityType.COURSE,
      entityId: courseId,
      metadata: { studentCount: count, studentIds, autoScheduled: true },
    }).catch((err) => console.error("Failed to write activity log", err))

    return { count, success: true }
  }
)
