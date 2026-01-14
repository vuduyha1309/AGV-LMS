// Curriculum related types
import { Lesson, Module } from "@prisma/client"

/**
 * Module with its lessons - used in atomic curriculum operations
 */
export interface ModuleWithLessons extends Module {
  lessons: Lesson[]
}
