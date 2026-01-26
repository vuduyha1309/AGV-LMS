export interface SubmissionData {
  score: number | null
  status: string
  feedback: string | null
  submittedAt: Date | null
}

export interface AssignmentData {
  id: string
  title: string | null
  maxScore: number
  submissions: SubmissionData[]
}

export interface UserProgressData {
  isCompleted: boolean
}

export interface LessonData {
  id: string
  assignment: AssignmentData | null
  userProgress: UserProgressData[]
}

export interface ModuleData {
  id: string
  title: string
  lessons: LessonData[]
}

export interface CourseData {
  id: string
  title: string
  modules: ModuleData[]
}

export interface EnrollmentData {
  enrollmentDate: Date
  lastActiveAt: Date
  course: CourseData
}

export interface ModuleProgressResult {
  id: string
  title: string
  totalLessons: number
  completedLessons: number
  isCompleted: boolean
  progress: number
}

export interface AssignmentResult {
  id: string
  title: string
  maxScore: number
  deadline: Date | null
  score: number | null
  status: string
  feedback: string | null
  submittedAt: Date | null
}

export interface EnrollmentResult {
  id: string
  title: string
  enrollmentDate: Date
  lastActiveAt: Date
  totalProgress: number
  modules: ModuleProgressResult[]
  assignments: AssignmentResult[]
  stats: {
    totalModules: number
    completedModules: number
    avgScore: number
  }
}
