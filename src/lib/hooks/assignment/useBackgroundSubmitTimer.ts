import { useCallback, useEffect, useRef } from "react"

interface UseBackgroundSubmitTimerProps {
  submissionId?: string
  duration: number // in minutes
  startTime?: Date
  onTimeUp?: () => Promise<void> | void
}

export function useBackgroundSubmitTimer({
  duration,
  startTime,
  onTimeUp,
}: UseBackgroundSubmitTimerProps) {
  const hasSubmittedRef = useRef(false)
  const timerRef = useRef<NodeJS.Timeout | null>(null)

  const checkTimeExpired = useCallback((): boolean => {
    if (!startTime) return false

    const elapsed = Math.floor((Date.now() - new Date(startTime).getTime()) / 1000)
    const total = duration * 60

    return elapsed >= total
  }, [startTime, duration])

  const handleTimeUp = useCallback(async () => {
    if (hasSubmittedRef.current) return

    hasSubmittedRef.current = true
    await onTimeUp?.()
  }, [onTimeUp])

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (!document.hidden && checkTimeExpired()) {
        handleTimeUp()
      }
    }

    document.addEventListener("visibilitychange", handleVisibilityChange)
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange)
  }, [checkTimeExpired, handleTimeUp])

  useEffect(() => {
    if (checkTimeExpired()) {
      handleTimeUp()
      return
    }

    timerRef.current = setInterval(() => {
      if (checkTimeExpired()) {
        handleTimeUp()
      }
    }, 1000)

    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [checkTimeExpired, handleTimeUp])
}
