"use client"
import signup from "@/app/(auth)/data/mutations/signup.mutation"
import { Signup } from "@/app/(auth)/data/schema"
import { Form, FORM_ERROR } from "@/app/components/Form"
import { LabeledTextField } from "@/app/components/LabeledTextField"
import { useMutation } from "@blitzjs/rpc"
import { useRouter } from "next/navigation"

type SignupFormProps = {
  onSuccess?: () => void
}

export const SignupForm = (_props: SignupFormProps) => {
  const [signupMutation] = useMutation(signup)
  const router = useRouter()

  return (
    <div>
      <h1>Create an Account</h1>

      <Form
        submitText="Create Account"
        schema={Signup}
        initialValues={{ email: "", password: "" }}
        onSubmit={async (values) => {
          try {
            await signupMutation(values)
            router.refresh()
            router.push("/")
          } catch (error: unknown) {
            if (
              error !== null &&
              typeof error === "object" &&
              "code" in error &&
              error.code === "P2002" &&
              "meta" in error &&
              typeof error.meta === "object" &&
              error.meta !== null &&
              "target" in error.meta &&
              Array.isArray(error.meta.target) &&
              error.meta.target.includes("email")
            ) {
              return { email: "This email is already being used" }
            } else {
              return { [FORM_ERROR]: String(error) }
            }
          }
        }}
      >
        <LabeledTextField name="email" label="Email" placeholder="Email" />
        <LabeledTextField name="password" label="Password" placeholder="Password" type="password" />
      </Form>
    </div>
  )
}
