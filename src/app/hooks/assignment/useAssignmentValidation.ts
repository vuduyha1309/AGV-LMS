import type { FormData, RubricItem } from "@/app/hooks/assignment/useCreateAssignmentForm"
import { ASSIGNMENT_VALIDATION_ERRORS } from "@/lib/constants/assignment-validation"
import { DEFAULT_VALUES } from "@/lib/constants/defaults.constants"
import { AssignmentStatus } from "@prisma/client"

export function validateAssignment(formData: FormData, rubricItems: RubricItem[]): string | null {
  if (!formData.title.trim()) return ASSIGNMENT_VALIDATION_ERRORS.titleRequired
  if (formData.assignmentStatus === AssignmentStatus.PUBLISHED) {
    if (!formData.description?.trim()) return ASSIGNMENT_VALIDATION_ERRORS.descriptionRequired
    if (!formData.instructions?.trim()) return ASSIGNMENT_VALIDATION_ERRORS.instructionsRequired
    if (!formData.duration || formData.duration <= DEFAULT_VALUES.MIN_DURATION)
      return ASSIGNMENT_VALIDATION_ERRORS.durationRequired
    if (!formData.maxScore || formData.maxScore <= DEFAULT_VALUES.MIN_SCORE)
      return ASSIGNMENT_VALIDATION_ERRORS.maxScoreRequired
    if (!formData.assignmentType) return ASSIGNMENT_VALIDATION_ERRORS.assignmentTypeRequired
    if (!formData.tags || formData.tags.length === 0)
      return ASSIGNMENT_VALIDATION_ERRORS.tagsRequired
    if (rubricItems.length === 0) return ASSIGNMENT_VALIDATION_ERRORS.rubricRequired
    if (!formData.questions || formData.questions.length === 0)
      return ASSIGNMENT_VALIDATION_ERRORS.questionsRequired
  }

  return null
}
