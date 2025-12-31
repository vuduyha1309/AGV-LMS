"use client"

import React, { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useMutation } from "@blitzjs/rpc"
import { UserRole } from "@prisma/client"

import login from "@/app/(auth)/mutations/login"
import { RoleSwitcher } from "@/app/components/layout/auth/RoleSwitcher"
import { InputField } from "@/app/components/layout/auth/InputField"
import { Button } from "@/app/components/layout/auth/Button"

type LoginRole = typeof UserRole.STUDENT | typeof UserRole.TEACHER

// Interface này giúp tránh lỗi TypeScript khi router push string
interface StringRouter {
  push: (href: string) => void
  replace?: (href: string) => void
  back?: () => void
  forward?: () => void
}

export const LoginForm = () => {
  const router = useRouter()
  const [loginMutation] = useMutation(login)
  const [isLoading, setIsLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [role, setRole] = useState<LoginRole>(UserRole.STUDENT)

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsLoading(true)
    setErrorMsg(null)

    const formData = new FormData(event.currentTarget)
    const email = formData.get("email") as string
    const password = formData.get("password") as string

    try {
      await loginMutation({ email, password, role })
      const safeRouter = router as unknown as StringRouter

      // Chuyển hướng dựa trên vai trò
      if (role === UserRole.TEACHER) {
        safeRouter.push("/dashboard/teacher")
      } else {
        safeRouter.push("/dashboard/student")
      }
    } catch (error: unknown) {
      console.error("Login failed", error)
      if (error instanceof Error) {
        setErrorMsg(error.message)
      } else {
        setErrorMsg("Đăng nhập thất bại, vui lòng thử lại")
      }
      setIsLoading(false)
    }
  }

  return (
    <>
      <RoleSwitcher
        currentRole={role === UserRole.TEACHER ? "TEACHER" : "STUDENT"}
        onChange={(r) => setRole(r === "TEACHER" ? UserRole.TEACHER : UserRole.STUDENT)}
      />

      {errorMsg && (
        <div className="mb-6 p-4 bg-destructive/10 text-destructive text-sm font-medium rounded-xl border border-destructive/20 flex items-center">
          ⚠️ {errorMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <InputField
          name="email"
          label="Địa chỉ Email"
          type="email"
          placeholder="demo@minilms.com"
          required
        />
        <InputField
          name="password"
          label="Mật khẩu"
          type="password"
          placeholder="••••••••"
          rightLabel={
            <Link
              href="/forgot-password"
              tabIndex={-1}
              className="hover:underline text-primary text-[11px] font-bold"
            >
              QUÊN MẬT KHẨU?
            </Link>
          }
          required
        />
        <div className="pt-2">
          <Button type="submit" fullWidth disabled={isLoading}>
            {isLoading
              ? "Đang xử lý..."
              : `Đăng nhập với vai trò ${role === UserRole.STUDENT ? "Sinh viên" : "Giảng viên"}`}
          </Button>
        </div>
      </form>
    </>
  )
}
