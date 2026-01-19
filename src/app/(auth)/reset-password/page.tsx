import { ResetPasswordForm } from "@/app/(auth)/components/ResetPasswordForm"
import { AuthHeader } from "@/app/components/layout/auth/AuthHeader"
import { Metadata } from "next"
import { Suspense } from "react"

export const metadata: Metadata = {
  title: "Đặt lại mật khẩu | AGV Academy",
  description: "Đặt lại mật khẩu mới cho tài khoản của bạn",
}

export default function ResetPasswordPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-auth-pattern text-auth-text">
      <div className="mb-6">
        <AuthHeader />
      </div>

      <div className="w-full max-w-[448px] bg-card rounded-2xl shadow-xl border border-border/50 p-8 md:p-10">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold text-foreground">Đặt lại mật khẩu</h1>
          <p className="text-sm text-muted-foreground mt-2">
            Vui lòng nhập mật khẩu mới cho tài khoản của bạn.
          </p>
        </div>
        <Suspense fallback={<div className="text-center">Đang tải...</div>}>
          <ResetPasswordForm />
        </Suspense>
      </div>

      <div className="mt-8 text-center text-xs opacity-60 font-medium">
        © 2025 AGV Academy. All rights reserved.
      </div>
    </div>
  )
}
