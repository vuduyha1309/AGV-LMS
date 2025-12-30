"use client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/app/components/ui/card"
import { Input } from "@/app/components/ui/input"
import { useMutation } from "@blitzjs/rpc"
import { AuthenticationError, PromiseReturnType } from "blitz"
import type { Route } from "next"
// import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import login from "src/app/(auth)/mutations/login"
import { Login } from "src/app/(auth)/validations"
import { Form, FORM_ERROR } from "src/app/components/Form"
import { Button } from "src/app/components/ui/button"
type LoginFormProps = {
  onSuccess?: (user: PromiseReturnType<typeof login>) => void
}

export const LoginForm = (_props: LoginFormProps) => {
  const [loginMutation] = useMutation(login)
  const router = useRouter()
  const next = useSearchParams()?.get("next")
  return (
    <Card className="border-border bg-card text-card-foreground shadow-sm">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl font-bold tracking-tight">Đăng nhập</CardTitle>
        <CardDescription className="text-muted-foreground">
          Nhập email và mật khẩu để truy cập hệ thống
        </CardDescription>
      </CardHeader>

      <CardContent>
        <Form
          submitText="Login"
          schema={Login}
          initialValues={{ email: "", password: "" }}
          onSubmit={async (values) => {
            try {
              await loginMutation(values)
              router.refresh()
              if (next) {
                router.push(next as Route)
              } else {
                router.push("/")
              }
            } catch (error: unknown) {
              if (error instanceof AuthenticationError) {
                return { [FORM_ERROR]: "Sorry, those credentials are invalid" }
              } else {
                return {
                  [FORM_ERROR]: "Sorry, we had an unexpected error. Please try again. - " + error,
                }
              }
            }
          }}
        >
          <div className="grid w-full max-w-sm items-center gap-3">
            <label htmlFor="email">Email</label>
            <Input type="email" id="email" placeholder="Email" />
          </div>

          <div className="grid w-full max-w-sm items-center gap-3">
            <label htmlFor="password">Password</label>
            <Input type="password" id="password" placeholder="Password" />
          </div>
          <div>
            {/* <Link href={"/forgot-password"}>Forgot your password?</Link> */}
            <Button variant="outline">Forgot your password?</Button>
          </div>
        </Form>
      </CardContent>
    </Card>
  )
}
