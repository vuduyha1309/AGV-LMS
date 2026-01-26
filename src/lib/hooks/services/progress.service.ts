import { ARRAY_LENGTH, LOCK_REASONS, type LockReason } from "@/lib/constants"
import { ModuleWithLessonsAndProgress } from "@/lib/types/prisma.types"
import db from "db"

export const ProgressService = {
  // Given modules with lessons and user progress, compute lock status for each lesson
  computeLockStatus(modules: ModuleWithLessonsAndProgress[]) {
    const lockMap = new Map<string, { isLocked: boolean; reason?: LockReason }>()

    // Initially, assume previous module is completed
    let isPreviousModuleCompleted = true

    for (const modulee of modules) {
      // Skip empty modules, inherit lock status from previous module
      if (modulee.lessons.length === ARRAY_LENGTH.EMPTY) {
        continue
      }

      // Check Module Lock
      // If the previous module is not completed, this module is locked
      const isModuleLocked = !isPreviousModuleCompleted

      let isPreviousLessonCompleted = true

      for (let i = 0; i < modulee.lessons.length; i++) {
        const lesson = modulee.lessons[i]

        // Lesson Lock Logic
        let isLocked = false
        let reason: LockReason | undefined

        if (isModuleLocked) {
          isLocked = true
          reason = LOCK_REASONS.PREVIOUS_MODULE_INCOMPLETE
        } else if (!isPreviousLessonCompleted) {
          // If previous lesson is not completed, lock this lesson
          isLocked = true
          reason = LOCK_REASONS.PREVIOUS_LESSON_INCOMPLETE
        }

        // Save lock status to map
        lockMap.set(lesson.id, { isLocked, reason })

        // Update status for next iteration
        const isCompleted = lesson.userProgress?.[0]?.isCompleted ?? false
        isPreviousLessonCompleted = isCompleted
      }
      // Update for next module
      isPreviousModuleCompleted = isPreviousLessonCompleted
    }

    return lockMap
  },

  // Given userId and courseId, determine lock status for all lessons in the course
  async canAccessLesson(userId: string, lessonId: string) {
    // Get the lesson and its module/course info
    const currentLesson = await db.lesson.findUnique({
      where: { id: lessonId },
      select: {
        id: true,
        position: true,
        moduleId: true,
        module: { select: { position: true, courseId: true } },
      },
    })

    if (!currentLesson) return { canAccess: false, reason: LOCK_REASONS.NOT_ENROLLED }

    // Check lesson in the same module
    const prevLessonSameModule = await db.lesson.findFirst({
      where: {
        moduleId: currentLesson.moduleId,
        position: { lt: currentLesson.position },
      },
      orderBy: { position: "desc" },
      select: { id: true },
    })

    if (prevLessonSameModule) {
      // Check progress
      const progress = await db.userProgress.findUnique({
        where: { studentId_lessonId: { studentId: userId, lessonId: prevLessonSameModule.id } },
      })
      if (!progress?.isCompleted) {
        return { canAccess: false, reason: LOCK_REASONS.PREVIOUS_LESSON_INCOMPLETE }
      }
      return { canAccess: true }
    }

    // If no previous lesson in the same module, find previous module with lessons
    let currentModulePosition = currentLesson.module.position

    while (currentModulePosition > ARRAY_LENGTH.EMPTY) {
      const prevModule = await db.module.findFirst({
        where: {
          courseId: currentLesson.module.courseId,
          position: { lt: currentModulePosition },
        },
        orderBy: { position: "desc" },
        include: {
          lessons: {
            orderBy: { position: "desc" },
            take: 1, // Check only the last lesson
            select: { id: true },
          },
        },
      })

      if (!prevModule) {
        // No previous module => First module with lessons => Access
        return { canAccess: true }
      }

      // Skip empty modules - continue searching
      if (prevModule.lessons.length === 0) {
        currentModulePosition = prevModule.position
        continue
      }

      // Found module with lessons - check if last lesson is completed
      const lastLessonPrevModule = prevModule.lessons[0]
      const progress = await db.userProgress.findUnique({
        where: { studentId_lessonId: { studentId: userId, lessonId: lastLessonPrevModule.id } },
      })

      if (!progress?.isCompleted) {
        return { canAccess: false, reason: LOCK_REASONS.PREVIOUS_MODULE_INCOMPLETE }
      }

      return { canAccess: true }
    }

    // If we've gone through all modules and found none with lessons before
    return { canAccess: true }
  },
}
