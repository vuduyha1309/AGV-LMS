"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { RESET_PASSWORD_UI, VERIFY_EMAIL_UI } from "@/lib/constants/auth.constants"
import { useResetPasswordLogic } from "@/lib/hooks/auth/useResetPassword"
import { ResetPasswordClientSchema } from "@/lib/utils/validations"
import { CheckCircle2, Eye, EyeOff } from "lucide-react"
import Link from "next/link"
import React, { useState } from "react"

const SuccessView = () => (
  <div className="text-center animate-in fade-in zoom-in duration-300">
    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-green-100 text-green-600 mb-4">
      <CheckCircle2 size={24} />
    </div>
    <h3 className="text-lg font-bold text-foreground mb-2">{RESET_PASSWORD_UI.SUCCESS.TITLE}</h3>
    <p className="text-muted-foreground text-sm mb-6">{RESET_PASSWORD_UI.SUCCESS.DESC}</p>
    <Link href={VERIFY_EMAIL_UI.ROUTES.LOGIN}>
      <Button className="w-full">{RESET_PASSWORD_UI.SUCCESS.BUTTON}</Button>
    </Link>
  </div>
)

const InvalidTokenView = () => (
  <div className="text-center">
    <p className="mb-4 text-destructive font-medium">{RESET_PASSWORD_UI.ERRORS.NO_TOKEN}</p>
    <Link href="/forgot-password">
      <Button variant="outline" className="w-full">
        {RESET_PASSWORD_UI.FORM.BTN_RETRY}
      </Button>
    </Link>
  </div>
)

export const ResetPasswordForm = () => {
  const {
    token,
    isLoading,
    isSuccess,
    errorMsg,
    showPassword,
    togglePassword,
    handleSubmit,
    clearError,
  } = useResetPasswordLogic()

  const [localError, setLocalError] = useState<string | null>(null)

  const onFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLocalError(null)

    const formData = new FormData(e.currentTarget)
    const rawData = {
      password: formData.get("password"),
      passwordConfirmation: formData.get("passwordConfirmation"),
    }

    const validate = ResetPasswordClientSchema.safeParse(rawData)

    if (!validate.success) {
      setLocalError(validate.error.errors[0].message)
      return
    }

    handleSubmit(e)
  }

  const displayError = localError || errorMsg

  if (isSuccess) return <SuccessView />
  if (!token) return <InvalidTokenView />

  return (
    <form onSubmit={onFormSubmit} className="space-y-5" noValidate>
      <div className="space-y-2">
        <label className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
          {RESET_PASSWORD_UI.FORM.LABEL_PASS}
        </label>
        <div className="relative">
          <Input
            name="password"
            type={showPassword ? "text" : "password"}
            placeholder={RESET_PASSWORD_UI.FORM.PLACEHOLDER}
            onChange={() => {
              setLocalError(null)
              clearError ? clearError() : null
            }}
            className={
              displayError && !displayError.includes("khớp")
                ? "border-destructive ring-destructive/20"
                : ""
            }
          />
          <button
            type="button"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
            onClick={togglePassword}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
        {displayError && !displayError.includes("khớp") && (
          <p className="text-xs text-destructive font-medium">{displayError}</p>
        )}
      </div>

      <div className="space-y-2">
        <label className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
          {RESET_PASSWORD_UI.FORM.LABEL_CONFIRM}
        </label>
        <Input
          name="passwordConfirmation"
          type={showPassword ? "text" : "password"}
          placeholder={RESET_PASSWORD_UI.FORM.PLACEHOLDER}
          onChange={() => {
            setLocalError(null)
            clearError ? clearError() : null
          }}
          className={
            displayError && displayError.includes("khớp")
              ? "border-destructive ring-destructive/20"
              : ""
          }
        />
        {displayError && displayError.includes("khớp") && (
          <p className="text-xs text-destructive font-medium">{displayError}</p>
        )}
      </div>

      <div className="pt-2">
        <Button type="submit" className="w-full rounded-full" disabled={isLoading} size="lg">
          {isLoading ? RESET_PASSWORD_UI.FORM.BTN_LOADING : RESET_PASSWORD_UI.FORM.BTN_SUBMIT}
        </Button>
      </div>
    </form>
  )
}
