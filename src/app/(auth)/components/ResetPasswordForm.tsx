"use client"

import { useMutation } from "@blitzjs/rpc"
import { CheckCircle2, Eye, EyeOff } from "lucide-react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import React, { useState } from "react"

import resetPassword from "@/app/(auth)/data/mutations/reset-password.mutation"
import { Button } from "@/app/components/layout/auth/Button"
import { InputField } from "@/app/components/layout/auth/InputField"
import { AUTH_CONFIG, RESET_PASSWORD_UI, VERIFY_EMAIL_UI } from "@/lib/constants/auth.constants"

// eslint-disable-next-line max-lines-per-function
export const ResetPasswordForm = () => {
  const searchParams = useSearchParams()
  const token = searchParams.get("token")
  const router = useRouter()

  const [resetPasswordMutation] = useMutation(resetPassword, { throwOnError: false })

  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [showPassword, setShowPassword] = useState(false)

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsLoading(true)
    setErrorMsg(null)

    const formData = new FormData(event.currentTarget)
    const password = formData.get("password") as string
    const passwordConfirmation = formData.get("passwordConfirmation") as string

    if (password !== passwordConfirmation) {
      setErrorMsg(RESET_PASSWORD_UI.ERRORS.MATCH)
      setIsLoading(false)
      return
    }

    if (password.length < AUTH_CONFIG.PASSWORD_MIN_LENGTH) {
      setErrorMsg(RESET_PASSWORD_UI.ERRORS.LENGTH)
      setIsLoading(false)
      return
    }

    try {
      await resetPasswordMutation({
        password,
        passwordConfirmation,
        token: token || "",
      })
      setIsSuccess(true)

      setTimeout(() => router.push(VERIFY_EMAIL_UI.ROUTES.LOGIN), AUTH_CONFIG.REDIRECT_DELAY_MS)
    } catch (error: unknown) {
      console.error("Reset Password Error:", error)

      if (error instanceof Error) {
        if (error.name === "ZodError" || error.message.includes("too_small")) {
          setErrorMsg(RESET_PASSWORD_UI.ERRORS.ZOD_TOO_SMALL)
        } else if (error.name === "ResetPasswordError") {
          setErrorMsg(error.message)
        } else {
          setErrorMsg(RESET_PASSWORD_UI.ERRORS.TOKEN_INVALID)
        }
      } else {
        setErrorMsg(RESET_PASSWORD_UI.ERRORS.GENERIC)
      }
      setIsLoading(false)
    }
  }

  if (isSuccess) {
    return (
      <div className="text-center animate-in fade-in zoom-in duration-300">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-green-100 text-green-600 mb-4">
          <CheckCircle2 size={24} />
        </div>
        {/*  Success UI */}
        <h3 className="text-lg font-bold text-foreground mb-2">
          {RESET_PASSWORD_UI.SUCCESS.TITLE}
        </h3>
        <p className="text-muted-foreground text-sm mb-6">{RESET_PASSWORD_UI.SUCCESS.DESC}</p>
        <Link href={VERIFY_EMAIL_UI.ROUTES.LOGIN}>
          <Button fullWidth>{RESET_PASSWORD_UI.SUCCESS.BUTTON}</Button>
        </Link>
      </div>
    )
  }

  if (!token) {
    return (
      <div className="text-center">
        <p className="mb-4 text-destructive font-medium">
          {/*  No Token Error */}
          {RESET_PASSWORD_UI.ERRORS.NO_TOKEN}
        </p>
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
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="relative">
        <InputField
          name="password"
          //  Form UI Constants
          label={RESET_PASSWORD_UI.FORM.LABEL_PASS}
          type={showPassword ? "text" : "password"}
          placeholder={RESET_PASSWORD_UI.FORM.PLACEHOLDER}
          required
          error={errorMsg || undefined}
          onChange={() => setErrorMsg(null)}
        />
        <button
          type="button"
          className="absolute right-3 top-[30px] text-muted-foreground hover:text-foreground transition-colors"
          onClick={() => setShowPassword(!showPassword)}
        >
          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>

      <InputField
        name="passwordConfirmation"
        label={RESET_PASSWORD_UI.FORM.LABEL_CONFIRM}
        type={showPassword ? "text" : "password"}
        placeholder={RESET_PASSWORD_UI.FORM.PLACEHOLDER}
        required
        error={errorMsg || undefined}
        onChange={() => setErrorMsg(null)}
      />

      <div className="pt-2">
        <Button type="submit" fullWidth disabled={isLoading}>
          {isLoading ? RESET_PASSWORD_UI.FORM.BTN_LOADING : RESET_PASSWORD_UI.FORM.BTN_SUBMIT}
        </Button>
      </div>
    </form>
  )
}
