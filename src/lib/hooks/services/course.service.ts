import { ModuleInput } from "@/app/(dashboard)/data/schema"
import { ARRAY_LENGTH } from "@/lib/constants"
import { PrismaClient } from "@prisma/client"

type TransactionClient = Omit<
  PrismaClient,
  "$connect" | "$disconnect" | "$on" | "$transaction" | "$use" | "$extends"
>

export async function syncCourseModulesAndLessons(
  tx: TransactionClient,
  courseId: string,
  modulesInput: ModuleInput[] | undefined
): Promise<void> {
  // Delete all modules and lessons if no modules provided
  if (!modulesInput || modulesInput.length === ARRAY_LENGTH.EMPTY) {
    await tx.module.deleteMany({ where: { courseId } })
    return
  }

  const inputModuleIds = modulesInput.map((m) => m.id).filter((id) => id)

  // Delete modules that are not in the input list
  await tx.module.deleteMany({
    where: {
      courseId,
      id: { notIn: inputModuleIds },
    },
  })

  // Update or create each module
  for (let mIndex = 0; mIndex < modulesInput.length; mIndex++) {
    const modules = modulesInput[mIndex]
    // Update or create module
    const savedModule = await tx.module.upsert({
      where: { id: modules.id },
      update: {
        title: modules.title,
        position: mIndex,
      },
      create: {
        id: modules.id,
        title: modules.title,
        position: mIndex,
        courseId,
      },
    })

    // Update lessons within the module
    const inputLessonIds = modules.lessons.map((l) => l.id).filter((id) => id)

    // Delete lessons that are not in the input list
    await tx.lesson.deleteMany({
      where: {
        moduleId: savedModule.id,
        id: { notIn: inputLessonIds },
      },
    })

    // Update or create lessons
    await Promise.all(
      modules.lessons.map((lesson, lIndex) =>
        tx.lesson.upsert({
          where: { id: lesson.id },
          update: {
            title: lesson.title,
            type: lesson.type,
            duration: lesson.duration,
            content: lesson.content,
            videoUrl: lesson.videoUrl,
            assignmentId: lesson.assignmentId,
            position: lIndex,
            moduleId: savedModule.id,
          },
          create: {
            id: lesson.id,
            title: lesson.title,
            type: lesson.type,
            duration: lesson.duration,
            content: lesson.content,
            videoUrl: lesson.videoUrl,
            assignmentId: lesson.assignmentId,
            position: lIndex,
            moduleId: savedModule.id,
          },
        })
      )
    )
  }
}
