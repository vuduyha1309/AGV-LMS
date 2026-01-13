import { useEffect } from "react"

export function useAssignmentBeforeUnload(isDirty: boolean) {
  useEffect(() => {
    if (!isDirty) return

    // Handle reload / close tab / external navigation
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault()
      e.returnValue = "Nếu thoát bây giờ, bài tập sẽ không được lưu. Bạn có chắc chắn muốn thoát?"
      return e.returnValue
    }

    // Handle browser back button
    const handlePopState = (e: PopStateEvent) => {
      const shouldProceed = window.confirm(
        "Nếu thoát bây giờ, bài tập sẽ không được lưu. Bạn có chắc chắn muốn thoát?"
      )
      if (!shouldProceed) {
        // Push state back to prevent back
        window.history.pushState(null, "", window.location.href)
      }
    }

    window.addEventListener("beforeunload", handleBeforeUnload)
    window.addEventListener("popstate", handlePopState)

    // Push initial state để có thể intercept back
    window.history.pushState(null, "", window.location.href)

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload)
      window.removeEventListener("popstate", handlePopState)
    }
  }, [isDirty])
}
