"use client"

import { useMutation } from "@blitzjs/rpc"
import { CheckCircle2, Eye, EyeOff } from "lucide-react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import React, { useState } from "react"

import resetPassword from "@/app/(auth)/data/mutations/reset-password.mutation"
import { Button } from "@/app/components/layout/auth/Button"
import { InputField } from "@/app/components/layout/auth/InputField"

// eslint-disable-next-line max-lines-per-function
export const ResetPasswordForm = () => {
  const searchParams = useSearchParams()
  const token = searchParams.get("token")
  const router = useRouter()

  const [resetPasswordMutation] = useMutation(resetPassword, { throwOnError: false })

  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [showPassword, setShowPassword] = useState(false)

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsLoading(true)
    setErrorMsg(null)

    const formData = new FormData(event.currentTarget)
    const password = formData.get("password") as string
    const passwordConfirmation = formData.get("passwordConfirmation") as string

    if (password !== passwordConfirmation) {
      setErrorMsg("Mật khẩu xác nhận không khớp.")
      setIsLoading(false)
      return
    }

    if (password.length < 6) {
      setErrorMsg("Mật khẩu phải có ít nhất 6 ký tự.")
      setIsLoading(false)
      return
    }

    try {
      await resetPasswordMutation({
        password,
        passwordConfirmation,
        token: token || "",
      })
      setIsSuccess(true)
      setTimeout(() => router.push("/login"), 3000)
    } catch (error: unknown) {
      console.error("Reset Password Error:", error)

      if (error instanceof Error) {
        if (error.name === "ZodError" || error.message.includes("too_small")) {
          setErrorMsg("Dữ liệu không hợp lệ. Mật khẩu quá ngắn (tối thiểu 6 ký tự).")
        } else if (error.name === "ResetPasswordError") {
          setErrorMsg(error.message)
        } else {
          setErrorMsg("Đường dẫn không hợp lệ hoặc đã hết hạn.")
        }
      } else {
        setErrorMsg("Có lỗi xảy ra. Vui lòng thử lại.")
      }
      setIsLoading(false)
    }
  }

  if (isSuccess) {
    return (
      <div className="text-center animate-in fade-in zoom-in duration-300">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-green-100 text-green-600 mb-4">
          <CheckCircle2 size={24} />
        </div>
        <h3 className="text-lg font-bold text-foreground mb-2">Đổi mật khẩu thành công!</h3>
        <p className="text-muted-foreground text-sm mb-6">
          Mật khẩu của bạn đã được cập nhật. Đang chuyển hướng đến trang đăng nhập...
        </p>
        <Link href="/login">
          <Button fullWidth>Đăng nhập ngay</Button>
        </Link>
      </div>
    )
  }

  if (!token) {
    return (
      <div className="text-center">
        <p className="mb-4 text-destructive font-medium">
          Đường dẫn không hợp lệ (Thiếu mã xác thực).
        </p>
        <Link href="/forgot-password">
          <Button
            fullWidth
            className="bg-transparent border border-input text-foreground hover:bg-accent hover:text-accent-foreground"
          >
            Yêu cầu lại
          </Button>
        </Link>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="relative">
        <InputField
          name="password"
          label="Mật khẩu mới"
          type={showPassword ? "text" : "password"}
          placeholder="••••••"
          required
          error={errorMsg || undefined}
          onChange={() => setErrorMsg(null)}
        />
        <button
          type="button"
          className="absolute right-3 top-[30px] text-muted-foreground hover:text-foreground transition-colors"
          onClick={() => setShowPassword(!showPassword)}
        >
          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>

      <InputField
        name="passwordConfirmation"
        label="Nhập lại mật khẩu"
        type={showPassword ? "text" : "password"}
        placeholder="••••••"
        required
        error={errorMsg || undefined}
        onChange={() => setErrorMsg(null)}
      />

      <div className="pt-2">
        <Button type="submit" fullWidth disabled={isLoading}>
          {isLoading ? "Đang cập nhật..." : "Đặt lại mật khẩu"}
        </Button>
      </div>
    </form>
  )
}
