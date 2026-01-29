import { formatTimeAgo } from "@/lib/helpers/time-format"
import { useMounted } from "@/lib/hooks/common/useMounted"
import { useMemo } from "react"

const TIME_AGO_FALLBACK = "--"

export function useTimeAgo(date: Date | string | null) {
  const isMounted = useMounted()

  const timeAgo = useMemo(() => {
    if (!isMounted) return TIME_AGO_FALLBACK
    return formatTimeAgo(date)
  }, [date, isMounted])

  return timeAgo
}
