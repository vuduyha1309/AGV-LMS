"use server"
import {
  CreateCourseSchema,
  LessonInput,
  ModuleInput,
} from "@/app/(dashboard)/data/schema/create-course.schema"
import { ARRAY_LENGTH, DEFAULT_VALUES, POSITION } from "@/lib/constants"
import { logActivity } from "@/lib/helpers/activity-log"
import { resolver } from "@blitzjs/rpc"
import db, { EntityType, LogAction, Prisma } from "db"

const transformLesson = (
  lesson: LessonInput,
  index: number
): Prisma.LessonUncheckedCreateWithoutModuleInput => ({
  title: lesson.title,
  type: lesson.type,
  position: index + POSITION.START_POSITION,
  content: lesson.content || null,
  videoUrl: lesson.videoUrl || null,
  duration: lesson.duration || null,
  isPublished: DEFAULT_VALUES.IS_PUBLISHED,
  assignmentId: lesson.assignmentId || null,
})

const transformModule = (
  module: ModuleInput,
  index: number
): Prisma.ModuleCreateWithoutCourseInput => {
  const hasLessons = module.lessons && module.lessons.length > ARRAY_LENGTH.EMPTY

  return {
    title: module.title,
    position: index + POSITION.START_POSITION,
    isPublished: DEFAULT_VALUES.IS_PUBLISHED,
    lessons: hasLessons
      ? {
          create: module.lessons.map(transformLesson),
        }
      : undefined,
  }
}

const buildModulesInput = (
  modules: ModuleInput[] | undefined
): Prisma.ModuleCreateNestedManyWithoutCourseInput | undefined => {
  const hasModules = modules && modules.length > ARRAY_LENGTH.EMPTY

  if (!hasModules) {
    return undefined
  }

  return {
    create: modules.map(transformModule),
  }
}
export default resolver.pipe(
  resolver.zod(CreateCourseSchema),
  resolver.authorize(),

  async (input, ctx) => {
    const userId = ctx.session.userId
    const { modules, imageUrl, autoEnroll, prerequisites, ...courseData } = input
    const modulesInput = buildModulesInput(modules)

    // Create course with nested modules and lessons
    const course = await db.course.create({
      data: {
        ...courseData,
        teacherId: userId,
        imageUrl: imageUrl || null,
        isAutoEnroll: autoEnroll,
        hasCertificate: prerequisites,
        modules: modulesInput,
      },
      include: {
        modules: {
          orderBy: { position: "asc" },
          include: {
            lessons: {
              orderBy: { position: "asc" },
            },
          },
        },
      },
    })

    // Log activity
    logActivity({
      actorId: userId,
      action: LogAction.CREATE,
      entityType: EntityType.COURSE,
      entityId: course.id,
      metadata: {
        id: course.id,
        title: course.title,
      },
    }).catch((err) => {
      console.error("Failed to write activity log", err)
    })

    return course
  }
)
