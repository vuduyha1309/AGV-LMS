import createEmptyAssignmentMutation from "@/app/(dashboard)/data/mutations/create-empty-assignment.mutation"
import updateAssignmentAutosaveMutation from "@/app/(dashboard)/data/mutations/update-assignment-autosave.mutation"
import type { FormData } from "@/app/hooks/assignment/useCreateAssignmentForm"
import { useMutation } from "@blitzjs/rpc"
import { useRouter, useSearchParams } from "next/navigation"
import { useEffect, useRef, useState } from "react"

interface UseCreateAssignmentMutationReturn {
  assignmentId: string | null
  autosaveAssignment: React.MutableRefObject<(data: Partial<FormData>) => Promise<void>>
  showErrorDialog: boolean
  setShowErrorDialog: (show: boolean) => void
  errorMessage: string
}

export function useCreateAssignmentMutation(): UseCreateAssignmentMutationReturn {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [assignmentId, setAssignmentId] = useState<string | null>(null)
  const [showErrorDialog, setShowErrorDialog] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")

  const [createEmptyAssignment] = useMutation(createEmptyAssignmentMutation)
  const [updateAssignmentAutosave] = useMutation(updateAssignmentAutosaveMutation)

  const creatingRef = useRef(false)

  useEffect(() => {
    if (creatingRef.current) return

    const urlAssignmentId = searchParams.get("id")
    if (urlAssignmentId) {
      creatingRef.current = true
      setAssignmentId(urlAssignmentId)
      return
    }

    creatingRef.current = true
    createEmptyAssignment()
      .then((result) => {
        setAssignmentId(result.id)
        router.replace(`?id=${result.id}`, { scroll: false })
      })
      .catch((error) => {
        const message = error instanceof Error ? error.message : "Lỗi tạo bài tập"
        setErrorMessage(message)
        setShowErrorDialog(true)
      })
  }, [])

  // eslint-disable-next-line @typescript-eslint/no-empty-function
  const autosaveAssignment = useRef<(data: Partial<FormData>) => Promise<void>>(
    async (_data: Partial<FormData>) => {
      // Placeholder, will be replaced in useEffect
    }
  ) as React.MutableRefObject<(data: Partial<FormData>) => Promise<void>>

  useEffect(() => {
    autosaveAssignment.current = async (data: Partial<FormData>) => {
      if (!assignmentId) {
        return
      }

      try {
        await updateAssignmentAutosave({
          id: assignmentId,
          ...data,
        })
      } catch (error) {
        console.error("Autosave error:", error)
      }
    }
  }, [assignmentId, updateAssignmentAutosave])

  return {
    assignmentId,
    autosaveAssignment,
    showErrorDialog,
    setShowErrorDialog,
    errorMessage,
  }
}
