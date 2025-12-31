import { Metadata } from "next"
import { LoginForm } from "@/app/(auth)/components/LoginForm"
import { AuthHeader } from "@/app/(auth)/components/common/AuthHeader"

export const metadata: Metadata = {
  title: "Đăng nhập | AGV Academy",
  description: "Đăng nhập vào hệ thống quản lý học tập",
}

export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-auth-pattern text-auth-text">
      <div className="mb-6">
        <AuthHeader />
      </div>

      <div className="w-full max-w-[448px] bg-card rounded-2xl shadow-xl border border-border/50 p-8 md:p-10">
        <LoginForm />
      </div>

      <div className="mt-8 text-center text-xs opacity-60 font-medium">
        © 2025 AGV Academy. All rights reserved.
      </div>
    </div>
  )
}
