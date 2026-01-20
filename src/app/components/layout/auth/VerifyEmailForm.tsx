"use client"

import verifyEmailMutation from "@/app/(dashboard)/data/mutations/verify-email.mutation"
import { VerifyErrorView } from "@/app/components/layout/verify/VerifyErrorView"
import { VerifyExpiredView } from "@/app/components/layout/verify/VerifyExpiredView"
import { VerifyLoadingView } from "@/app/components/layout/verify/VerifyLoadingView"
import { VerifySuccessView } from "@/app/components/layout/verify/VerifySuccessView"
import { VERIFY_EMAIL_UI } from "@/lib/constants/auth.constants"
import { useMutation } from "@blitzjs/rpc"
import { useRouter, useSearchParams } from "next/navigation"
import { useEffect, useState } from "react"

export function VerifyEmailForm() {
  const searchParams = useSearchParams()
  const token = searchParams.get("token")
  const router = useRouter()

  const [verifyEmail] = useMutation(verifyEmailMutation)
  const [status, setStatus] = useState<"LOADING" | "SUCCESS" | "ERROR" | "EXPIRED">("LOADING")
  const [message, setMessage] = useState("")

  useEffect(() => {
    if (!token) {
      setStatus("ERROR")
      setMessage(VERIFY_EMAIL_UI.MESSAGES.NO_TOKEN)
      return
    }

    verifyEmail({ token })
      .then(() => setStatus("SUCCESS"))
      .catch((error) => {
        const msg = error.message || VERIFY_EMAIL_UI.MESSAGES.DEFAULT_ERROR
        setMessage(msg)

        if (msg.toLowerCase().includes(VERIFY_EMAIL_UI.MESSAGES.KEYWORD_EXPIRED)) {
          setStatus("EXPIRED")
        } else {
          setStatus("ERROR")
        }
      })
  }, [token, verifyEmail])

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div
        className="w-full max-w-md space-y-6 border border-border bg-card p-8 text-center shadow-lg transition-all"
        style={{ borderRadius: "var(--radius)" }}
      >
        {status === "LOADING" && <VerifyLoadingView />}
        {status === "SUCCESS" && (
          <VerifySuccessView onGoToLogin={() => router.push(VERIFY_EMAIL_UI.ROUTES.LOGIN)} />
        )}
        {status === "EXPIRED" && <VerifyExpiredView />}
        {status === "ERROR" && <VerifyErrorView message={message} />}
      </div>
    </div>
  )
}
