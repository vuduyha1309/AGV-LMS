export interface CourseInput {
  totalProgress: number
  title?: string
  enrollmentDate?: Date | string | null
}

export interface ModuleInput {
  totalLessons: number
  completedLessons: number
}

export interface AssignmentInput {
  id: string
  title: string
  submittedAt: Date | string | null | undefined
  score: number | null | undefined
  maxScore: number
}

export interface UseStudentStatsProps {
  currentCourse?: CourseInput | null
  modules: ModuleInput[]
  assignments: AssignmentInput[]
  courses: CourseInput[]
}
