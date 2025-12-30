import { Metadata } from "next"
import { LoginForm } from "@/app/(auth)/components/LoginForm"

export const metadata: Metadata = {
  title: "Đăng nhập | AGV Academy",
  description: "Đăng nhập vào hệ thống quản lý học tập",
}

export default function LoginPage() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center p-4"
      style={{
        backgroundImage:
          "linear-gradient(to right bottom, oklch(0.97 0.014 254.604) 0px, oklch(0.93 0.034 272.788) 100%)",
        color: "oklch(0.145 0 0)",
      }}
    >
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">AGV Academy</h1>
          <p className="text-sm text-gray-500">Hệ thống quản lý học tập</p>
        </div>

        <LoginForm />

        <div className="text-center text-xs text-gray-400 mt-6">
          © 2025 AGV Academy. All rights reserved.
        </div>
      </div>
    </div>
  )
}
