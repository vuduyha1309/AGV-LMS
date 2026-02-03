export interface LessonProgressStat {
  id: string
  title: string
  courseId: string
  teacherId: string
  completedAt: string
  isScheduledToday: boolean
  lateDays: number
  earlyDays?: number
}

export interface AssignmentStat {
  id: string
  title: string
  score: number | null
  maxScore: number
  courseId: string
  teacherId: string
  submittedAt?: string
  gradedAt?: string
  status: string
}

export interface AttendanceInput {
  userId: string
  classSession: {
    courseId: string
    startTime: Date
    course: {
      id: string
      teacherId: string
    }
  } | null
}

export interface SubmissionInput {
  assignmentId: string
  score: number | null
  submittedAt: Date
  gradedAt: Date | null
  assignment: {
    title: string | null
    maxScore: number
    createdBy: string
    lessons: {
      module: {
        course: {
          id: string
          teacherId: string
        }
      }
    }[]
  }
  status: string
}

export interface CompletedProgressInput {
  lessonId: string
  completedAt: Date | null
  lesson: {
    title: string
    module: {
      courseId: string
      course: {
        teacherId: string
      }
    }
  }
}
