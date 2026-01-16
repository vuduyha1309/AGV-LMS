"use client"
import settingPassword from "@/app/(dashboard)/data/mutations/setting/setting-password.mutation"
import {
  ChangePasswordInput,
  ChangePasswordSchema,
} from "@/app/(dashboard)/data/schema/settings.schema"
import { SETTINGS_LABELS } from "@/lib/constants"
import { useMutation } from "@blitzjs/rpc"
import { zodResolver } from "@hookform/resolvers/zod"
import { useCallback } from "react"
import { useForm, UseFormReturn } from "react-hook-form"
import { toast } from "sonner"

interface UseSecuritySettingsReturn {
  form: UseFormReturn<ChangePasswordInput>
  isSubmitting: boolean
  onSubmit: () => void
}

export function useSecuritySettings(): UseSecuritySettingsReturn {
  const [changePasswordMutation, { isPending: isSubmitting }] = useMutation(settingPassword)

  const form = useForm<ChangePasswordInput>({
    resolver: zodResolver(ChangePasswordSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
    mode: "onSubmit",
    reValidateMode: "onChange",
  })

  const handleSubmit = useCallback(
    async (values: ChangePasswordInput) => {
      try {
        const result = await changePasswordMutation(values)
        if (!result.success) {
          if (result.error === "WRONG_PASSWORD") {
            form.setError("currentPassword", {
              type: "manual",
              message:
                SETTINGS_LABELS.SECURITY.WRONG_CURRENT_PASSWORD || "Mật khẩu hiện tại không đúng",
            })
            form.setFocus("currentPassword")
            return
          }

          toast.error("Đã có lỗi xảy ra: " + result.error)
          return
        }
        toast.success(SETTINGS_LABELS.SECURITY.SUCCESS)
        form.reset()
      } catch (error: unknown) {
        console.error("Change password error:", error)
      }
    },
    [changePasswordMutation, form]
  )

  const onSubmit = useCallback(() => {
    form.handleSubmit(handleSubmit)()
  }, [form, handleSubmit])

  return {
    form,
    isSubmitting,
    onSubmit,
  }
}
