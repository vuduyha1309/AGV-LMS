"use client"

import { useMutation } from "@blitzjs/rpc"
import { UserRole } from "@prisma/client"
import Link from "next/link"
import { useRouter } from "next/navigation"
import React, { useState } from "react"

import login from "@/app/(auth)/data/mutations/login.mutation"
import { Button } from "@/app/components/layout/auth/Button"
import { InputField } from "@/app/components/layout/auth/InputField"
import { RoleSwitcher } from "@/app/components/layout/auth/RoleSwitcher"

type LoginRole = typeof UserRole.STUDENT | typeof UserRole.TEACHER

interface StringRouter {
  push: (href: string) => void
  replace?: (href: string) => void
  back?: () => void
  forward?: () => void
}

export const LoginForm = () => {
  const router = useRouter()

  const [loginMutation] = useMutation(login, {
    throwOnError: false,
  })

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
      if (role === UserRole.TEACHER) {
        safeRouter.push("/teacher")
      } else {
        safeRouter.push("/student")
      }

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      if (error.message && error.message.includes("vai trò")) {
        setErrorMsg(error.message)
      } else if (error.name === "AuthenticationError") {
        setErrorMsg("Email hoặc mật khẩu không chính xác")
      } else {
        setErrorMsg(error.message || "Đăng nhập thất bại, vui lòng thử lại")
      }

      setIsLoading(false)
    }
  }

  const handleInputChange = () => {
    if (errorMsg) setErrorMsg(null)
  }

  return (
    <>
      <RoleSwitcher
        currentRole={role === UserRole.TEACHER ? "TEACHER" : "STUDENT"}
        onChange={(r) => setRole(r === "TEACHER" ? UserRole.TEACHER : UserRole.STUDENT)}
      />

      <form onSubmit={handleSubmit} className="space-y-5">
        <InputField
          name="email"
          label="Địa chỉ Email"
          type="email"
          placeholder="demo@minilms.com"
          required
          error={errorMsg ? " " : undefined}
          onChange={handleInputChange}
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
          error={errorMsg || undefined}
          onChange={handleInputChange}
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
