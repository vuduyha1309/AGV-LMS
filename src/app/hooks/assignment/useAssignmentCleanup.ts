import deleteAssignmentMutation from "@/app/(dashboard)/data/mutations/delete-assignment.mutation"
import { useMutation } from "@blitzjs/rpc"
import { useEffect, useRef } from "react"

export function useAssignmentCleanup(
  assignmentId: string | null,
  isDirty: boolean,
  assignmentIdRef: React.MutableRefObject<string | null>
) {
  const [deleteAssignment] = useMutation(deleteAssignmentMutation)
  const isDirtyRef = useRef(isDirty)

  useEffect(() => {
    isDirtyRef.current = isDirty
  }, [isDirty])

  useEffect(() => {
    return () => {
      const assignId = assignmentIdRef.current

      // Cleanup chạy = user đã navigate (confirm beforeunload)
      // Nên delete luôn
      if (assignId) {
        setTimeout(() => {
          deleteAssignment({ id: assignId }).catch((error) => {
            console.error("Failed to delete assignment:", error)
          })
          // Clear localStorage sau khi xóa
          localStorage.removeItem("pending_assignment_id")
          sessionStorage.removeItem("assignment_has_changes")
        }, 0)
      }
    }
  }, [deleteAssignment, assignmentIdRef])
}
