import { LOCK_REASONS, type LockReason } from "@/lib/constants"
import { ModuleWithLessonsAndProgress } from "@/lib/types/prisma.types"
import db from "db"

export const ProgressService = {
  // Given modules with lessons and user progress, compute lock status for each lesson
  computeLockStatus(modules: ModuleWithLessonsAndProgress[]) {
    const lockMap = new Map<string, { isLocked: boolean; reason?: LockReason }>()

    // Initially, assume previous module is completed
    let isPreviousModuleCompleted = true

    for (const modulee of modules) {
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

    // If no previous lesson in the same module, check previous module
    const prevModule = await db.module.findFirst({
      where: {
        courseId: currentLesson.module.courseId,
        position: { lt: currentLesson.module.position },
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

    if (prevModule) {
      // If previous module has no lessons, consider it completed
      if (prevModule.lessons.length === 0) return { canAccess: true }

      // Check if the last lesson of the previous module is completed
      const lastLessonPrevModule = prevModule.lessons[0]
      const progress = await db.userProgress.findUnique({
        where: { studentId_lessonId: { studentId: userId, lessonId: lastLessonPrevModule.id } },
      })

      if (!progress?.isCompleted) {
        return { canAccess: false, reason: LOCK_REASONS.PREVIOUS_MODULE_INCOMPLETE }
      }
    }

    // If no previous module => This is the first lesson of the course => Access
    return { canAccess: true }
  },
}
