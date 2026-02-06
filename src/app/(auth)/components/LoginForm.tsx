"use client"

import { RoleSwitcher } from "@/components/layout/auth/RoleSwitcher"
// Thay đổi import sang component chuẩn
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { LOGIN_UI } from "@/lib/constants/auth.constants"
import { useLoginLogic } from "@/lib/hooks/auth/useLogin"
import { LoginClientSchema } from "@/lib/utils/validations"
import { UserRole } from "@prisma/client"
import Link from "next/link"
import React, { useState } from "react"

export const LoginForm = () => {
  const { role, isLoading, errorMsg, handleRoleChange, handleInputChange, handleSubmit } =
    useLoginLogic()

  const [localError, setLocalError] = useState<string | null>(null)

  const onFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLocalError(null)

    const formData = new FormData(e.currentTarget)
    const rawData = {
      email: formData.get("email"),
      password: formData.get("password"),
    }

    const validate = LoginClientSchema.safeParse(rawData)

    if (!validate.success) {
      setLocalError(validate.error.errors[0].message)
      return
    }

    handleSubmit(e)
  }

  const displayError = localError || errorMsg

  return (
    <>
      <RoleSwitcher
        currentRole={role === UserRole.TEACHER ? "TEACHER" : "STUDENT"}
        onChange={handleRoleChange}
      />

      <form onSubmit={onFormSubmit} className="space-y-5" noValidate>
        {/* Field Email */}
        <div className="space-y-2">
          <label className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
            {LOGIN_UI.FORM.EMAIL_LABEL}
          </label>
          <Input
            name="email"
            type="email"
            placeholder={LOGIN_UI.FORM.EMAIL_PLACEHOLDER}
            onChange={() => {
              setLocalError(null)
              handleInputChange()
            }}
            className={
              displayError &&
              (displayError.toLowerCase().includes("email") || displayError.includes("tài khoản"))
                ? "border-destructive ring-destructive/20"
                : ""
            }
          />
          {displayError &&
            (displayError.toLowerCase().includes("email") ||
              displayError.includes("tài khoản")) && (
              <p className="text-xs text-destructive font-medium">{displayError}</p>
            )}
        </div>

        {/* Field Password */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <label className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
              {LOGIN_UI.FORM.PASSWORD_LABEL}
            </label>
            <Link
              href={LOGIN_UI.ROUTES.FORGOT_PASSWORD}
              tabIndex={-1}
              className="hover:underline text-primary text-[11px] font-bold"
            >
              {LOGIN_UI.FORM.FORGOT_PASSWORD}
            </Link>
          </div>
          <Input
            name="password"
            type="password"
            placeholder={LOGIN_UI.FORM.PASSWORD_PLACEHOLDER}
            onChange={() => {
              setLocalError(null)
              handleInputChange()
            }}
            className={
              displayError &&
              !(displayError.toLowerCase().includes("email") || displayError.includes("tài khoản"))
                ? "border-destructive ring-destructive/20"
                : ""
            }
          />
          {displayError &&
            !(
              displayError.toLowerCase().includes("email") || displayError.includes("tài khoản")
            ) && <p className="text-xs text-destructive font-medium">{displayError}</p>}
        </div>

        <div className="pt-2">
          <Button type="submit" disabled={isLoading} className="w-full rounded-full" size="lg">
            {isLoading ? LOGIN_UI.FORM.BTN_LOADING : "Đăng nhập"}
          </Button>
        </div>
      </form>
    </>
  )
}
