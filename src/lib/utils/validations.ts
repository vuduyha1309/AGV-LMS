import { z } from "zod"

const emailRule = z
  .string({ required_error: "Vui lòng nhập địa chỉ Email." })
  .min(1, "Vui lòng nhập địa chỉ Email.")
  .email("Địa chỉ Email không đúng định dạng (ví dụ: name@example.com).")
  .trim()

const passwordLoginRule = z
  .string({ required_error: "Vui lòng nhập mật khẩu." })
  .min(1, "Vui lòng nhập mật khẩu.")
  .trim()

const passwordNewRule = z
  .string({ required_error: "Vui lòng nhập mật khẩu mới." })
  .min(6, "Mật khẩu phải có ít nhất 6 ký tự.")
  .trim()

export const ForgotPasswordClientSchema = z.object({
  email: emailRule,
})

export const LoginClientSchema = z.object({
  email: emailRule,
  password: passwordLoginRule,
})

export const ResetPasswordClientSchema = z
  .object({
    password: passwordNewRule,
    passwordConfirmation: z.string().min(1, "Vui lòng nhập lại mật khẩu."),
  })
  .refine((data) => data.password === data.passwordConfirmation, {
    message: "Mật khẩu nhập lại không khớp.",
    path: ["passwordConfirmation"],
  })
