import { ForgotPasswordForm } from "@/app/(auth)/components/ForgotPasswordForm"
import { AuthHeader } from "@/app/components/layout/auth/AuthHeader"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Quên mật khẩu | AGV Academy",
  description: "Khôi phục mật khẩu tài khoản",
}

export default function ForgotPasswordPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-auth-pattern text-auth-text">
      <div className="mb-6">
        <AuthHeader />
      </div>
      <div className="w-full max-w-[448px] bg-card rounded-2xl shadow-xl border border-border/50 p-8 md:p-10">
        <ForgotPasswordForm />
      </div>
      <div className="mt-8 text-center text-xs opacity-60 font-medium">
        © 2025 AGV Academy. All rights reserved.
      </div>
    </div>
  )
}
