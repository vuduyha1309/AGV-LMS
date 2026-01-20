import { z } from "zod"

export const GetStudentsSchema = z.object({
  search: z.string().optional(),
  tab: z.enum(["MINE", "ALL"]).default("MINE"),
  page: z.number().int().nonnegative().default(0),
  perPage: z.number().int().positive().default(10),
})

export const ResetPasswordSchema = z.object({
  studentId: z.string(),
})

export const StudentItemSchema = z.object({
  id: z.string(),
  name: z.string().nullable(),
  email: z.string(),
  image: z.string().nullable(),
  avgProgress: z.number(),
  lastActive: z.date().or(z.string()),
  joinDate: z.date().or(z.string()),

  isMyStudent: z.boolean(),
  status: z.enum(["ACTIVE", "PENDING", "BLOCKED"]).optional(),
  isCreatedByMe: z.boolean(),
})

export type StudentListResult = z.infer<typeof StudentItemSchema>

export interface PaginatedStudentResult {
  students: StudentListResult[]
  count: number
}

export const CreateStudentSchema = z.object({
  email: z.string().min(1, "Vui lòng nhập email").email("Email không đúng định dạng"),
})
