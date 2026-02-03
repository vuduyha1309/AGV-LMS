import { useMutation, useQuery } from "@blitzjs/rpc"
import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import { z } from "zod"

import createStudent from "@/app/(dashboard)/data/mutations/students/create-student.mutation"
import searchUsersQuery from "@/app/(dashboard)/data/queries/students/search-users.query"
import { CreateStudentSchema } from "@/app/(dashboard)/data/schema/students.schemas"
import { AUTOSAVE_CONFIG } from "@/lib/constants"
import { useDebounce } from "@/lib/hooks/common"

interface UseAddStudentProps {
  onSuccess?: () => void
}

export const useAddStudent = ({ onSuccess }: UseAddStudentProps = {}) => {
  const [isOpen, setIsOpen] = useState(false)
  const [createStudentMutation, { isPending }] = useMutation(createStudent)

  const form = useForm<z.infer<typeof CreateStudentSchema>>({
    resolver: zodResolver(CreateStudentSchema),
    defaultValues: { email: "" },
  })

  // 1.Get the value of the email being entered.
  const emailValue = form.watch("email")

  // 2. Debounce the email value (wait 500ms)
  const debouncedEmail = useDebounce(emailValue, AUTOSAVE_CONFIG.DEBOUNCE_MS)

  // 3. Call the search query (Live Search).
  const [existingStudents] = useQuery(
    searchUsersQuery,
    { query: debouncedEmail },
    {
      suspense: false,
      enabled: !!debouncedEmail && debouncedEmail.length >= 2,
    }
  )

  const handleSubmitForm = async (values: z.infer<typeof CreateStudentSchema>) => {
    // 4. Validate Logic
    const isDuplicate = existingStudents?.some(
      (s) => s.email.toLowerCase() === values.email.toLowerCase().trim()
    )

    if (isDuplicate) {
      toast.error("Sinh viên này đã tồn tại trong hệ thống!", {
        description: "Vui lòng kiểm tra lại danh sách gợi ý bên dưới.",
      })
      form.setError("email", {
        type: "manual",
        message: "Email này đã tồn tại trong hệ thống.",
      })
      return
    }

    try {
      await createStudentMutation(values)
      toast.success("Thêm sinh viên thành công!")
      setIsOpen(false)
      form.reset()
      if (onSuccess) onSuccess()
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error ? error.message : "Có lỗi xảy ra, vui lòng thử lại."
      toast.error(errorMessage)
    }
  }

  const handleCancel = () => {
    setIsOpen(false)
    form.reset()
  }

  return {
    isOpen,
    setIsOpen,
    form,
    handleCreateStudent: form.handleSubmit(handleSubmitForm),
    handleCancel,
    isLoading: isPending,
    existingStudents,
  }
}
