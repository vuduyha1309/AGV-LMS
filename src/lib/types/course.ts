export type Lesson = {
  id: string
  title: string
  description?: string
  type: "VIDEO" | "TEXT" | "QUIZ" | "ASSIGNMENT"
  position: number
  duration?: number
  content?: string
  isActive?: boolean
}

export type Module = {
  id: string
  title: string
  position: number
  lessons: Lesson[]
}

export type Course = {
  id: string
  title: string
  description?: string
  modules: Module[]
}
