"use client"

import { AuthErrorBoundary } from "@/app/components/shared/error/AuthErrorBoundary"
import { Button } from "@/app/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/app/components/ui/card"
import { CLIENT_AUTH } from "@/lib/constants"
import { AlertTriangle } from "lucide-react"
import { useEffect } from "react"

interface DashboardErrorProps {
  error: Error & { digest?: string }
  reset: () => void
}

export default function DashboardError({ error, reset }: DashboardErrorProps) {
  useEffect(() => {
    console.error("Dashboard error:", error)
  }, [error])

  // Check if this is an authorization error
  const isAuthError = error.name === "AuthorizationError"

  if (isAuthError) {
    return <AuthErrorBoundary error={error} />
  }

  return (
    <div className="flex items-center justify-center min-h-[60vh] space-y-6">
      <Card className="max-w-md w-full shadow-lg border-warning/20">
        <CardHeader className="text-center pb-2">
          <div className="mx-auto mb-4 p-4 rounded-full bg-warning/10">
            <AlertTriangle className="w-12 h-12 text-warning" />
          </div>
          <CardTitle className="text-xl font-bold">Đã xảy ra lỗi</CardTitle>
        </CardHeader>
        <CardContent className="text-center">
          <p className="text-muted-foreground">Có lỗi xảy ra khi tải trang. Vui lòng thử lại.</p>
        </CardContent>
        <CardFooter className="flex gap-3 justify-center">
          <Button variant="outline" onClick={() => reset()}>
            Thử lại
          </Button>
          <Button onClick={() => (window.location.href = CLIENT_AUTH.REDIRECT.LOGIN)}>
            {CLIENT_AUTH.MESSAGES.GO_HOME}
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}
