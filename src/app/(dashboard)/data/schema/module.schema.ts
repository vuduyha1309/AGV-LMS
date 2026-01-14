import { z } from "zod"

// Schema for creating a new module (atomic)
export const CreateModuleSchema = z.object({
  courseId: z.string().uuid("ID khóa học không hợp lệ"),
  title: z.string().min(1, "Tên module không được để trống").default("Module mới"),
})

export type CreateModuleInput = z.infer<typeof CreateModuleSchema>

// Schema for updating a module (atomic)
export const UpdateModuleSchema = z.object({
  moduleId: z.string().uuid("ID module không hợp lệ"),
  title: z.string().min(1, "Tên module không được để trống"),
})

export type UpdateModuleInput = z.infer<typeof UpdateModuleSchema>

// Schema for deleting a module (atomic)
export const DeleteModuleSchema = z.object({
  moduleId: z.string().uuid("ID module không hợp lệ"),
})

export type DeleteModuleInput = z.infer<typeof DeleteModuleSchema>

// Schema for reordering modules (drag-drop)
export const ReorderModulesSchema = z.object({
  courseId: z.string().uuid("ID khóa học không hợp lệ"),
  moduleIds: z.array(z.string().uuid()).min(1, "Danh sách module không được rỗng"),
})

export type ReorderModulesInput = z.infer<typeof ReorderModulesSchema>
