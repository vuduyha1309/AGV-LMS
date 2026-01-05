import { z } from "zod"

export const GetStudentsSchema = z.object({
  search: z.string().optional(),
})

export const StudentItemSchema = z.object({
  id: z.string(),
  name: z.string().nullable(),
  email: z.string(),
  image: z.string().nullable(),
  avgProgress: z.number(),
  lastActive: z.date().nullable(),
  joinDate: z.date().nullable(),
})

export type StudentListResult = z.infer<typeof StudentItemSchema>

export const CreateStudentSchema = z.object({
  email: z.string().min(1, "Vui lòng nhập email").email("Email không đúng định dạng"),
})
