import { useEffect, useRef } from "react"

export function useDebounce<T>(value: T, delay: number, onDebounce: (value: T) => void) {
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    timeoutRef.current = setTimeout(() => {
      onDebounce(value)
    }, delay)

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [value, delay, onDebounce])
}
