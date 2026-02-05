import {
  ARRAY_LENGTH,
  NOTIFICATION_MESSAGES,
  STUDENT_ROUTES,
  TEACHER_ROUTES,
} from "@/lib/constants"
import { SUBMISSION_MESSAGES } from "@/lib/constants/submission.constants"
import db, { NotificationType, UserRole } from "db"

export const NotificationService = {
  async notifyCourseUpdate(courseId: string, courseTitle: string, senderId: string) {
    const enrollments = await db.enrollment.findMany({
      where: {
        courseId,
        student: {
          notificationSetting: {
            OR: [{ courseUpdates: true }, { courseUpdates: undefined }],
          },
        },
      },
      select: { studentId: true },
    })

    if (enrollments.length === ARRAY_LENGTH.EMPTY) return

    await db.notification.createMany({
      data: enrollments.map((e) => ({
        userId: e.studentId,
        senderId,
        courseId,
        type: NotificationType.COURSE_UPDATE,
        title: NOTIFICATION_MESSAGES.COURSE_UPDATE_TITLE,
        message: NOTIFICATION_MESSAGES.COURSE_UPDATE_MESSAGE(courseTitle),
        linkUrl: STUDENT_ROUTES.COURSES.VIEW(courseId),
      })),
    })
  },

  async notifyDiscussionReply(payload: {
    replierId: string
    replierName: string
    parentId: string
    parentAuthorId: string
    courseId: string
    parentAuthorRole: UserRole
  }) {
    const { replierId, replierName, parentId, parentAuthorId, courseId, parentAuthorRole } = payload

    if (replierId === parentAuthorId) return

    const setting = await db.notificationSetting.findUnique({
      where: { userId: parentAuthorId },
      select: { discussionReplies: true },
    })

    const shouldNotify = setting?.discussionReplies ?? true
    if (!shouldNotify) return

    const linkUrl =
      parentAuthorRole === UserRole.STUDENT
        ? STUDENT_ROUTES.COURSES.DISCUSSION(courseId, parentId)
        : TEACHER_ROUTES.COURSES.DISCUSSION(courseId, parentId)

    await db.notification.create({
      data: {
        userId: parentAuthorId,
        senderId: replierId,
        courseId,
        type: NotificationType.DISCUSSION_REPLY,
        title: NOTIFICATION_MESSAGES.DISCUSSION_REPLY_TITLE,
        message: NOTIFICATION_MESSAGES.DISCUSSION_REPLY_MESSAGE(replierName),
        linkUrl,
      },
    })
  },

  async notifyAutoSubmittedAssignments(
    submissions: Array<{
      teacherId: string
      studentName: string | null
      assignmentId: string
      assignmentTitle: string | null
    }>
  ) {
    if (submissions.length === 0) return

    const byTeacher = new Map<string, typeof submissions>()
    for (const sub of submissions) {
      const key = sub.teacherId
      const existing = byTeacher.get(key)
      if (existing) {
        existing.push(sub)
      } else {
        byTeacher.set(key, [sub])
      }
    }

    const notificationData = Array.from(byTeacher.entries()).map(([teacherId, subs]) => {
      const submissionLinks = subs
        .map((s) => `${s.studentName || "Sinh viên"} - ${s.assignmentTitle || "Bài tập"}`)
        .join("; ")

      return {
        userId: teacherId,
        type: NotificationType.ASSIGNMENT_SUBMITTED,
        title: SUBMISSION_MESSAGES.SUCCESS,
        message: `${subs.length} bài tập đã tự động nộp: ${submissionLinks}`,
        linkUrl: TEACHER_ROUTES.ASSIGNMENT.VIEW(subs[0]?.assignmentId || ""),
      }
    })

    await db.notification.createMany({
      data: notificationData,
    })
  },
}
