import { Prisma } from "@prisma/client"

// === COURSE WITH COUNTS ===
const courseWithCounts = Prisma.validator<Prisma.CourseDefaultArgs>()({
  include: {
    _count: {
      select: {
        enrollments: true,
        modules: true,
      },
    },

    modules: {
      include: {
        _count: {
          select: {
            lessons: true,
          },
        },
      },
    },
  },
})
export type CourseWithRelations = Prisma.CourseGetPayload<typeof courseWithCounts>

// === GRADEBOOK ===
const lessonWithGradebookData = Prisma.validator<Prisma.LessonDefaultArgs>()({
  include: {
    assignment: true,
    submissions: {
      select: {
        score: true,
        status: true,
      },
    },
  },
})
export type LessonWithGradebookData = Prisma.LessonGetPayload<typeof lessonWithGradebookData>

// === COURSE DETAIL ===
const courseWithFullDetail = Prisma.validator<Prisma.CourseDefaultArgs>()({
  include: {
    teacher: {
      select: {
        id: true,
        name: true,
        email: true,
        image: true,
      },
    },
    modules: {
      include: {
        lessons: {
          include: {
            userProgress: {
              select: { isCompleted: true },
            },
          },
        },
      },
    },
    _count: {
      select: {
        enrollments: true,
        modules: true,
      },
    },
  },
})
export type CourseWithFullDetail = Prisma.CourseGetPayload<typeof courseWithFullDetail>

const moduleWithLessonsAndProgress = Prisma.validator<Prisma.ModuleDefaultArgs>()({
  select: {
    id: true,
    lessons: {
      select: {
        id: true,
        userProgress: {
          where: { isCompleted: true },
        },
      },
    },
  },
})
export type ModuleWithLessonsAndProgress = Prisma.ModuleGetPayload<
  typeof moduleWithLessonsAndProgress
>

// === DISCUSSIONS ===
const commentWithUser = Prisma.validator<Prisma.CommentDefaultArgs>()({
  include: {
    user: {
      select: {
        id: true,
        name: true,
        image: true,
      },
    },
    _count: {
      select: {
        likes: true,
        replies: true,
      },
    },
  },
})
export type CommentWithUser = Prisma.CommentGetPayload<typeof commentWithUser>

// === DISCUSSION DETAIL ===
const commentWithReplies = Prisma.validator<Prisma.CommentDefaultArgs>()({
  include: {
    user: {
      select: {
        id: true,
        name: true,
        image: true,
      },
    },
    _count: {
      select: {
        likes: true,
        replies: true,
      },
    },
    likes: {
      select: { id: true },
    },
    replies: {
      include: {
        user: {
          select: {
            id: true,
            name: true,
            image: true,
          },
        },
        _count: {
          select: { likes: true },
        },
        likes: {
          select: { id: true },
        },
      },
    },
  },
})
export type CommentWithReplies = Prisma.CommentGetPayload<typeof commentWithReplies>

export type AttendanceWithSession = Prisma.AttendanceGetPayload<{
  include: { classSession: true }
}>

export type EnrollmentWithDetails = Prisma.EnrollmentGetPayload<{
  include: {
    course: {
      include: {
        modules: {
          include: {
            lessons: {
              include: {
                userProgress: true
                assignment: {
                  include: {
                    submissions: true
                  }
                }
              }
            }
          }
        }
      }
    }
  }
}>
