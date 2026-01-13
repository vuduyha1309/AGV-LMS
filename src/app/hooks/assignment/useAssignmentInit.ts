import createEmptyAssignmentMutation from "@/app/(dashboard)/data/mutations/create-empty-assignment.mutation"
import { useMutation } from "@blitzjs/rpc"
import { useEffect, useRef } from "react"

interface UseAssignmentInitProps {
  setAssignmentId: (id: string) => void
  setErrorMessage: (message: string) => void
  setShowErrorDialog: (show: boolean) => void
  assignmentIdRef: React.MutableRefObject<string | null>
}

export function useAssignmentInit({
  setAssignmentId,
  setErrorMessage,
  setShowErrorDialog,
  assignmentIdRef,
}: UseAssignmentInitProps) {
  const [createEmptyAssignment] = useMutation(createEmptyAssignmentMutation)
  const creatingRef = useRef(false)

  useEffect(() => {
    // Nếu đang tạo hoặc đã tạo rồi, đừng tạo lần nữa
    if (creatingRef.current) return

    // Nếu đã có từ reload (localStorage), dùng cái cũ
    const pendingId = localStorage.getItem("pending_assignment_id")
    if (pendingId) {
      assignmentIdRef.current = pendingId
      setAssignmentId(pendingId)
      return
    }

    // Mark đang tạo để prevent multiple calls
    creatingRef.current = true

    const initializeAssignment = async () => {
      try {
        const result = await createEmptyAssignment()
        assignmentIdRef.current = result.id
        localStorage.setItem("pending_assignment_id", result.id)
        setAssignmentId(result.id)
      } catch (error) {
        creatingRef.current = false
        console.error("Failed to create empty assignment:", error)
        setErrorMessage("Không thể tạo bài tập rỗng")
        setShowErrorDialog(true)
      }
    }

    initializeAssignment()
  }, [])
}
