"use client"

import { VerifyEmailForm } from "@/app/components/layout/auth/VerifyEmailForm"
import { Loader2 } from "lucide-react"
import { Suspense } from "react"

export default function VerifyEmailPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-background text-muted-foreground">
          <Loader2 className="mr-2 h-6 w-6 animate-spin text-primary" />
          Đang tải...
        </div>
      }
    >
      <VerifyEmailForm />
    </Suspense>
  )
}
