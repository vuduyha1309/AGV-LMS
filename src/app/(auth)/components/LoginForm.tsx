"use client"

import { Button } from "@/components/layout/auth/Button"
import { InputField } from "@/components/layout/auth/InputField"
import { RoleSwitcher } from "@/components/layout/auth/RoleSwitcher"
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
        <InputField
          name="email"
          label={LOGIN_UI.FORM.EMAIL_LABEL}
          type="email"
          placeholder={LOGIN_UI.FORM.EMAIL_PLACEHOLDER}
          error={
            displayError &&
            (displayError.toLowerCase().includes("email") || displayError.includes("tài khoản"))
              ? displayError
              : undefined
          }
          onChange={() => {
            setLocalError(null)
            handleInputChange()
          }}
        />

        <InputField
          name="password"
          label={LOGIN_UI.FORM.PASSWORD_LABEL}
          type="password"
          placeholder={LOGIN_UI.FORM.PASSWORD_PLACEHOLDER}
          rightLabel={
            <Link
              href={LOGIN_UI.ROUTES.FORGOT_PASSWORD}
              tabIndex={-1}
              className="hover:underline text-primary text-[11px] font-bold"
            >
              {LOGIN_UI.FORM.FORGOT_PASSWORD}
            </Link>
          }
          error={
            displayError &&
            !(displayError.toLowerCase().includes("email") || displayError.includes("tài khoản"))
              ? displayError
              : undefined
          }
          onChange={() => {
            setLocalError(null)
            handleInputChange()
          }}
        />

        <div className="pt-2">
          <Button type="submit" fullWidth disabled={isLoading}>
            {isLoading
              ? LOGIN_UI.FORM.BTN_LOADING
              : LOGIN_UI.FORM.BTN_LOGIN(
                  role === UserRole.STUDENT ? LOGIN_UI.ROLES.STUDENT : LOGIN_UI.ROLES.TEACHER
                )}
          </Button>
        </div>
      </form>
    </>
  )
}
