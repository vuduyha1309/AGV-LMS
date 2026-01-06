"use server"
import { CreateCourseSchema } from "@/app/(dashboard)/data/schema/create-course.schema"
import { resolver } from "@blitzjs/rpc"
import db from "db"

export default resolver.pipe(
  resolver.zod(CreateCourseSchema),
  resolver.authorize(),

  async (input, ctx) => {
    const userId = ctx.session.userId
    const { modules, imageUrl, autoEnroll, prerequisites, ...courseData } = input

    // Create course with nested modules and lessons
    const course = await db.course.create({
      data: {
        ...courseData,
        teacherId: userId,
        imageUrl: imageUrl || null,
        isAutoEnroll: autoEnroll,
        hasCertificate: prerequisites,

        // Nested create for modules
        modules:
          modules && modules.length > 0
            ? {
                create: modules.map((module, moduleIndex) => ({
                  title: module.title,
                  position: moduleIndex + 1,
                  isPublished: false,

                  // Nested create for lessons within each module
                  lessons:
                    module.lessons && module.lessons.length > 0
                      ? {
                          create: module.lessons.map((lesson, lessonIndex) => ({
                            title: lesson.title,
                            type: lesson.type,
                            position: lessonIndex + 1,
                            content: lesson.content || null,
                            videoUrl: lesson.videoUrl || null,
                            duration: lesson.duration || null,
                            isPublished: false,
                          })),
                        }
                      : undefined,
                })),
              }
            : undefined,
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

    return course
  }
)
