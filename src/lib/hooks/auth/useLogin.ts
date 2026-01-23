import loginMutation from "@/app/(auth)/data/mutations/login.mutation"
import { LOGIN_UI } from "@/lib/constants/auth.constants"
import { useMutation } from "@blitzjs/rpc"
import { UserRole } from "@prisma/client"
import { useRouter } from "next/navigation"
import { useState } from "react"

type LoginRole = typeof UserRole.STUDENT | typeof UserRole.TEACHER

export const useLoginLogic = () => {
  const router = useRouter()
  const [login, { isPending: isMutating }] = useMutation(loginMutation, {
    throwOnError: false,
  })

  const [isLoading, setIsLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [role, setRole] = useState<LoginRole>(UserRole.STUDENT)

  const handleInputChange = () => {
    if (errorMsg) setErrorMsg(null)
  }

  const handleRoleChange = (r: string) => {
    setRole(r === "TEACHER" ? UserRole.TEACHER : UserRole.STUDENT)
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsLoading(true)
    setErrorMsg(null)

    const formData = new FormData(event.currentTarget)
    const email = formData.get("email") as string
    const password = formData.get("password") as string

    try {
      await login({ email, password, role })

      if (role === UserRole.TEACHER) {
        router.push(LOGIN_UI.ROUTES.TEACHER_DASHBOARD)
      } else {
        router.push(LOGIN_UI.ROUTES.STUDENT_DASHBOARD)
      }
    } catch (error: unknown) {
      if (error instanceof Error) {
        if (error.message.includes(LOGIN_UI.MESSAGES.ROLE_ERROR_KEYWORD)) {
          setErrorMsg(error.message)
        } else if (error.name === LOGIN_UI.MESSAGES.AUTH_ERROR_NAME) {
          setErrorMsg(LOGIN_UI.MESSAGES.INVALID_CREDENTIALS)
        } else {
          setErrorMsg(error.message || LOGIN_UI.MESSAGES.GENERIC_ERROR)
        }
      } else {
        setErrorMsg(LOGIN_UI.MESSAGES.GENERIC_ERROR)
      }

      setIsLoading(false)
    }
  }

  return {
    role,
    isLoading: isLoading || isMutating,
    errorMsg,
    handleRoleChange,
    handleInputChange,
    handleSubmit,
  }
}
