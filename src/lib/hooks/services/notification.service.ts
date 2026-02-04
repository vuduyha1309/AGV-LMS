import {
  ARRAY_LENGTH,
  NOTIFICATION_MESSAGES,
  STUDENT_ROUTES,
  TEACHER_ROUTES,
} from "@/lib/constants"
import db, { NotificationType, UserRole } from "db"

export const NotificationService = {
  // Notify students about course update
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

  // Notify parent comment author about new reply
  async notifyDiscussionReply(payload: {
    replierId: string
    replierName: string
    parentId: string
    parentAuthorId: string
    courseId: string
    parentAuthorRole: UserRole
  }) {
    const { replierId, replierName, parentId, parentAuthorId, courseId, parentAuthorRole } = payload

    // Avoid notifying oneself
    if (replierId === parentAuthorId) return

    // Check Notification Setting
    const setting = await db.notificationSetting.findUnique({
      where: { userId: parentAuthorId },
      select: { discussionReplies: true },
    })

    // Default to true if no setting exists
    const shouldNotify = setting?.discussionReplies ?? true
    if (!shouldNotify) return

    // Determine link URL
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
}
