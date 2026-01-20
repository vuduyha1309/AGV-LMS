import { useMutation } from "@blitzjs/rpc"
import { useRouter, useSearchParams } from "next/navigation"
import { useState } from "react"

import resetPasswordMutation from "@/app/(auth)/data/mutations/reset-password.mutation"
import { AUTH_CONFIG, RESET_PASSWORD_UI, VERIFY_EMAIL_UI } from "@/lib/constants/auth.constants"

export const useResetPasswordLogic = () => {
  const searchParams = useSearchParams()
  const token = searchParams.get("token")
  const router = useRouter()

  const [resetPassword, { isPending: isMutating }] = useMutation(resetPasswordMutation, {
    throwOnError: false,
  })

  const [isSuccess, setIsSuccess] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const togglePassword = () => setShowPassword((prev) => !prev)
  const clearError = () => setErrorMsg(null)

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsLoading(true)
    setErrorMsg(null)

    const formData = new FormData(event.currentTarget)
    const password = formData.get("password") as string
    const passwordConfirmation = formData.get("passwordConfirmation") as string

    // Validate Match
    if (password !== passwordConfirmation) {
      setErrorMsg(RESET_PASSWORD_UI.ERRORS.MATCH)
      setIsLoading(false)
      return
    }

    // Validate Length
    if (password.length < AUTH_CONFIG.PASSWORD_MIN_LENGTH) {
      setErrorMsg(RESET_PASSWORD_UI.ERRORS.LENGTH)
      setIsLoading(false)
      return
    }

    try {
      await resetPassword({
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

  return {
    token,
    isLoading: isLoading || isMutating,
    isSuccess,
    errorMsg,
    showPassword,
    togglePassword,
    handleSubmit,
    clearError,
  }
}
