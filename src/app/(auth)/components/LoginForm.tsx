"use client"

import { Button } from "@/app/components/layout/auth/Button"
import { InputField } from "@/app/components/layout/auth/InputField"
import { RoleSwitcher } from "@/app/components/layout/auth/RoleSwitcher"
import { useLoginLogic } from "@/app/hooks/auth/useLogin"
import { LOGIN_UI } from "@/lib/constants/auth.constants"
import { UserRole } from "@prisma/client"
import Link from "next/link"

export const LoginForm = () => {
  const { role, isLoading, errorMsg, handleRoleChange, handleInputChange, handleSubmit } =
    useLoginLogic()

  return (
    <>
      <RoleSwitcher
        currentRole={role === UserRole.TEACHER ? "TEACHER" : "STUDENT"}
        onChange={handleRoleChange}
      />

      <form onSubmit={handleSubmit} className="space-y-5">
        <InputField
          name="email"
          label={LOGIN_UI.FORM.EMAIL_LABEL}
          type="email"
          placeholder={LOGIN_UI.FORM.EMAIL_PLACEHOLDER}
          required
          error={errorMsg ? " " : undefined}
          onChange={handleInputChange}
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
          required
          error={errorMsg || undefined}
          onChange={handleInputChange}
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
