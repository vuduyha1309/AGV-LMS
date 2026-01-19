"use client"

import { Button } from "@/app/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/app/components/ui/card"
import { CLIENT_AUTH } from "@/lib/constants"
import { ShieldX } from "lucide-react"
import { Route } from "next"
import { useRouter } from "next/navigation"

interface AuthErrorBoundaryProps {
  error: Error
  message?: string
  redirectPath?: string
}

export function AuthErrorBoundary({
  error,
  message,
  redirectPath = CLIENT_AUTH.REDIRECT.LOGIN,
}: AuthErrorBoundaryProps) {
  const router = useRouter()

  const displayMessage = message || error.message || CLIENT_AUTH.MESSAGES.ACCESS_DENIED_DESCRIPTION

  return (
    <div className="flex items-center justify-center min-h-[60vh] p-4">
      <Card className="max-w-md w-full shadow-lg border-destructive/20">
        <CardHeader className="text-center pb-2">
          <div className="mx-auto mb-4 p-4 rounded-full bg-destructive/10">
            <ShieldX className="w-12 h-12 text-destructive" />
          </div>
          <CardTitle className="text-xl font-bold text-destructive">
            {CLIENT_AUTH.MESSAGES.ACCESS_DENIED_TITLE}
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center">
          <p className="text-muted-foreground">{displayMessage}</p>
        </CardContent>
        <CardFooter className="flex gap-3 justify-center">
          <Button variant="outline" onClick={() => router.back()}>
            {CLIENT_AUTH.MESSAGES.GO_BACK}
          </Button>
          <Button onClick={() => router.push(redirectPath as Route)}>
            {CLIENT_AUTH.MESSAGES.GO_HOME}
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}
