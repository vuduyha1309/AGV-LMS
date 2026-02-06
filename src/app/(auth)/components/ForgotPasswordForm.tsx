"use client"

import { useMutation } from "@blitzjs/rpc"
import { ArrowLeft, CheckCircle2 } from "lucide-react"
import Link from "next/link"
import React, { useRef, useState } from "react"

import forgotPassword from "@/app/(auth)/data/mutations/forgot-password.mutation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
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
          <Button className="w-full">Quay lại đăng nhập</Button>
        </Link>
      </div>
    )
  }

  return (
    <>
      <form ref={formRef} onSubmit={handleSubmit} className="space-y-5" noValidate>
        <div className="space-y-1">
          <p className="text-sm text-muted-foreground">
            Nhập email của bạn để nhận liên kết khôi phục mật khẩu.
          </p>
        </div>
        <div className="space-y-1">
          <label className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
            Địa chỉ Email
          </label>
          <Input
            name="email"
            type="email"
            placeholder="name@example.com"
            autoFocus
            onChange={() => setErrorMsg(null)}
            className={errorMsg ? "border-destructive ring-destructive/20" : ""}
          />
          {errorMsg && <p className="text-xs text-destructive font-medium">{errorMsg}</p>}
        </div>

        <div className="pt-2">
          <Button type="submit" className="w-full rounded-full" disabled={isLoading} size="lg">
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
