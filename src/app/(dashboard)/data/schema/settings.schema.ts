import { Language, Timezone } from "@prisma/client"
import { z } from "zod"

export const UpdateProfileSchema = z.object({
  name: z.string().min(1, "Tên không được để trống"),
  bio: z.string().max(500).optional(),
  timezone: z.nativeEnum(Timezone),
  language: z.nativeEnum(Language),
  image: z.string().url().optional().or(z.literal("")),
})

export type UpdateProfileInput = z.infer<typeof UpdateProfileSchema>

export const ChangePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "Vui lòng nhập mật khẩu hiện tại"),
    newPassword: z.string().min(8, "Mật khẩu phải có ít nhất 8 ký tự"),
    confirmPassword: z.string().min(8, "Mật khẩu phải có ít nhất 8 ký tự"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Mật khẩu không khớp",
    path: ["confirmPassword"],
  })

export type ChangePasswordInput = z.infer<typeof ChangePasswordSchema>
