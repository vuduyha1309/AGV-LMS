"use client"

import { Button } from "@/components/layout/auth/Button"
import { InputField } from "@/components/layout/auth/InputField"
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
      <Button fullWidth>{RESET_PASSWORD_UI.SUCCESS.BUTTON}</Button>
    </Link>
  </div>
)

const InvalidTokenView = () => (
  <div className="text-center">
    <p className="mb-4 text-destructive font-medium">{RESET_PASSWORD_UI.ERRORS.NO_TOKEN}</p>
    <Link href="/forgot-password">
      <Button
        fullWidth
        className="bg-transparent border border-input text-foreground hover:bg-accent hover:text-accent-foreground"
      >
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
      <div className="relative">
        <InputField
          name="password"
          label={RESET_PASSWORD_UI.FORM.LABEL_PASS}
          type={showPassword ? "text" : "password"}
          placeholder={RESET_PASSWORD_UI.FORM.PLACEHOLDER}
          error={displayError && !displayError.includes("khớp") ? displayError : undefined}
          onChange={() => {
            setLocalError(null)
            clearError ? clearError() : null
          }}
        />
        <button
          type="button"
          className="absolute right-3 top-[30px] text-muted-foreground hover:text-foreground transition-colors"
          onClick={togglePassword}
        >
          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>

      <InputField
        name="passwordConfirmation"
        label={RESET_PASSWORD_UI.FORM.LABEL_CONFIRM}
        type={showPassword ? "text" : "password"}
        placeholder={RESET_PASSWORD_UI.FORM.PLACEHOLDER}
        error={displayError && displayError.includes("khớp") ? displayError : undefined}
        onChange={() => {
          setLocalError(null)
          clearError ? clearError() : null
        }}
      />

      <div className="pt-2">
        <Button type="submit" fullWidth disabled={isLoading}>
          {isLoading ? RESET_PASSWORD_UI.FORM.BTN_LOADING : RESET_PASSWORD_UI.FORM.BTN_SUBMIT}
        </Button>
      </div>
    </form>
  )
}
