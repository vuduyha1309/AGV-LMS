"use client"

import { useState } from "react"
import { useMutation } from "@blitzjs/rpc"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { toast } from "sonner"

import createStudent from "@/app/(dashboard)/data/mutations/create-student.mutation"
import { CreateStudentSchema } from "@/students/students.schemas"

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

  const handleSubmitForm = async (values: z.infer<typeof CreateStudentSchema>) => {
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
  }
}
