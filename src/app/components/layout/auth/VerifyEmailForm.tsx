"use client"

import verifyEmailMutation from "@/app/(dashboard)/data/mutations/verify-email.mutation"
import { Button } from "@/app/components/ui/button"
import { VERIFY_EMAIL_UI } from "@/lib/constants/auth.constants"
import { useMutation } from "@blitzjs/rpc"
import { ArrowRight, CheckCircle2, Clock, Loader2, XCircle } from "lucide-react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { useEffect, useState } from "react"

// eslint-disable-next-line max-lines-per-function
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
        {status === "LOADING" && (
          <div className="flex flex-col items-center gap-4">
            <div className="relative">
              <div className="absolute inset-0 animate-ping rounded-full bg-primary/20 opacity-75"></div>
              <div className="relative rounded-full bg-card p-4 ring-1 ring-border">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            </div>
            {/*  Loading Text */}
            <h2 className="text-xl font-bold text-foreground">{VERIFY_EMAIL_UI.LOADING.TITLE}</h2>
            <p className="text-muted-foreground">{VERIFY_EMAIL_UI.LOADING.DESC}</p>
          </div>
        )}

        {status === "SUCCESS" && (
          <div className="flex animate-in fade-in zoom-in flex-col items-center gap-4 duration-300">
            <div className="rounded-full bg-primary/10 p-4">
              <CheckCircle2 className="h-10 w-10 text-primary" />
            </div>

            {/* Success Text */}
            <h2 className="text-2xl font-bold text-foreground">{VERIFY_EMAIL_UI.SUCCESS.TITLE}</h2>
            <p className="text-muted-foreground">{VERIFY_EMAIL_UI.SUCCESS.DESC}</p>

            <Button
              className="mt-4 w-full gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
              onClick={() => router.push(VERIFY_EMAIL_UI.ROUTES.LOGIN)}
              style={{ borderRadius: "calc(var(--radius) - 4px)" }}
            >
              {VERIFY_EMAIL_UI.SUCCESS.BUTTON} <ArrowRight size={16} />
            </Button>
          </div>
        )}

        {status === "EXPIRED" && (
          <div className="flex animate-in fade-in slide-in-from-bottom-4 flex-col items-center gap-4 duration-300">
            <div className="rounded-full bg-destructive/10 p-4">
              <Clock className="h-10 w-10 text-destructive" />
            </div>

            {/* Expired Text */}
            <h2 className="text-xl font-bold text-foreground">{VERIFY_EMAIL_UI.EXPIRED.TITLE}</h2>

            <div
              className="bg-destructive/5 border border-destructive/20 px-4 py-3 text-sm text-destructive font-medium"
              style={{ borderRadius: "var(--radius)" }}
            >
              {VERIFY_EMAIL_UI.EXPIRED.ALERT}
            </div>

            <div className="text-sm text-muted-foreground mt-2">
              {VERIFY_EMAIL_UI.EXPIRED.INSTRUCTION}
            </div>

            <Link
              href={VERIFY_EMAIL_UI.ROUTES.HOME}
              className="mt-2 text-sm font-medium text-primary hover:underline hover:text-primary/80"
            >
              {VERIFY_EMAIL_UI.COMMON.BACK_HOME}
            </Link>
          </div>
        )}

        {status === "ERROR" && (
          <div className="flex animate-in shake flex-col items-center gap-4 duration-300">
            <div className="rounded-full bg-destructive/10 p-4">
              <XCircle className="h-10 w-10 text-destructive" />
            </div>

            {/* Error Text */}
            <h2 className="text-xl font-bold text-destructive">{VERIFY_EMAIL_UI.ERROR.TITLE}</h2>

            <div className="rounded-md bg-destructive/10 px-4 py-2 text-sm text-destructive font-medium">
              {message}
            </div>

            <p className="text-sm text-muted-foreground">{VERIFY_EMAIL_UI.ERROR.DESC}</p>

            <Link
              href={VERIFY_EMAIL_UI.ROUTES.HOME}
              className="mt-2 text-sm font-medium text-primary hover:underline hover:text-primary/80"
            >
              {VERIFY_EMAIL_UI.COMMON.BACK_HOME}
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
