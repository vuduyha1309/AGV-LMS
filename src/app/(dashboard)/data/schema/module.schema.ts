import { VALIDATION_LIMITS, VALIDATION_MESSAGES } from "@/lib/constants"
import { z } from "zod"

// Schema for creating a new module (atomic)
export const CreateModuleSchema = z.object({
  courseId: z.string().uuid(VALIDATION_MESSAGES.COMMON.INVALID_UUID),
  title: z
    .string()
    // .min(VALIDATION_LIMITS.MODULE.TITLE_MIN, VALIDATION_MESSAGES.MODULE.TITLE_MIN)
    .max(VALIDATION_LIMITS.MODULE.TITLE_MAX, VALIDATION_MESSAGES.MODULE.TITLE_MAX)
    .default("Module mới"),
})

export type CreateModuleInput = z.infer<typeof CreateModuleSchema>

// Schema for updating a module (atomic)
export const UpdateModuleSchema = z.object({
  moduleId: z.string().uuid(VALIDATION_MESSAGES.COMMON.INVALID_UUID),
  title: z
    .string()
    // .min(VALIDATION_LIMITS.MODULE.TITLE_MIN, VALIDATION_MESSAGES.MODULE.TITLE_MIN)
    .max(VALIDATION_LIMITS.MODULE.TITLE_MAX, VALIDATION_MESSAGES.MODULE.TITLE_MAX),
})

export type UpdateModuleInput = z.infer<typeof UpdateModuleSchema>

// Schema for deleting a module (atomic)
export const DeleteModuleSchema = z.object({
  moduleId: z.string().uuid(VALIDATION_MESSAGES.COMMON.INVALID_UUID),
})

export type DeleteModuleInput = z.infer<typeof DeleteModuleSchema>

// Schema for reordering modules (drag-drop)
export const ReorderModulesSchema = z.object({
  courseId: z.string().uuid(VALIDATION_MESSAGES.COMMON.INVALID_UUID),
  moduleIds: z
    .array(z.string().uuid(VALIDATION_MESSAGES.COMMON.INVALID_UUID))
    .min(1, "Danh sách module không được rỗng"),
})

export type ReorderModulesInput = z.infer<typeof ReorderModulesSchema>
