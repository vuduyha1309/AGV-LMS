"use client"

import { useMutation } from "@blitzjs/rpc"
import { ArrowLeft, CheckCircle2 } from "lucide-react"
import Link from "next/link"
import React, { useRef, useState } from "react"

import forgotPassword from "@/app/(auth)/data/mutations/forgot-password.mutation"
import { Button } from "@/components/layout/auth/Button"
import { InputField } from "@/components/layout/auth/InputField"
import { ForgotPasswordClientSchema } from "@/lib/utils/validations"

export const ForgotPasswordForm = () => {
  const [forgotPasswordMutation] = useMutation(forgotPassword)
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  const formRef = useRef<HTMLFormElement>(null)

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsLoading(true)
    setErrorMsg(null)

    const formData = new FormData(event.currentTarget)
    const rawData = {
      email: formData.get("email"),
    }

    const validate = ForgotPasswordClientSchema.safeParse(rawData)

    if (!validate.success) {
      setErrorMsg(validate.error.errors[0].message)
      setIsLoading(false)
      return
    }

    const { email } = validate.data

    try {
      const result = await forgotPasswordMutation({ email })

      if (result.success === false) {
        setErrorMsg(result.error || "Có lỗi xảy ra.")
        setIsLoading(false)
        formRef.current?.reset()
        return
      }

      setIsSuccess(true)
    } catch (error) {
      console.error("System error:", error)
      setErrorMsg("Lỗi hệ thống. Vui lòng thử lại sau.")
      setIsLoading(false)
    }
  }

  if (isSuccess) {
    return (
      <div className="text-center animate-in fade-in zoom-in duration-300">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-green-100 text-green-600 mb-4">
          <CheckCircle2 size={24} />
        </div>
        <h3 className="text-lg font-bold text-foreground mb-2">Đã gửi email!</h3>
        <p className="text-muted-foreground text-sm mb-6">
          Vui lòng kiểm tra hộp thư đến để lấy liên kết khôi phục mật khẩu.
        </p>
        <Link href="/login">
          <Button fullWidth>Quay lại đăng nhập</Button>
        </Link>
      </div>
    )
  }

  return (
    <>
      {/* ✅ Thêm noValidate để tắt popup lỗi mặc định của trình duyệt */}
      <form ref={formRef} onSubmit={handleSubmit} className="space-y-5" noValidate>
        <InputField
          name="email"
          label="Địa chỉ Email"
          type="email"
          placeholder="name@example.com"
          autoFocus
          error={errorMsg || undefined}
          onChange={() => setErrorMsg(null)}
        />
        <div className="pt-2">
          <Button type="submit" fullWidth disabled={isLoading}>
            {isLoading ? "Đang gửi..." : "Gửi liên kết khôi phục"}
          </Button>
        </div>
        <div className="text-center pt-2">
          <Link
            href="/login"
            className="inline-flex items-center text-xs font-semibold text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft size={14} className="mr-1" />
            Quay lại đăng nhập
          </Link>
        </div>
      </form>
    </>
  )
}
