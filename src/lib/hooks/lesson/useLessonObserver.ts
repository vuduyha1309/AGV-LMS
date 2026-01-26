"use client"

import { useCallback, useRef, useState } from "react"

export function useLessonObserver() {
  const [isAtBottom, setIsAtBottom] = useState(false)
  const observerRef = useRef<IntersectionObserver | null>(null)

  const bottomRef = useCallback((node: HTMLDivElement | null) => {
    if (observerRef.current) {
      observerRef.current.disconnect()
    }

    if (node) {
      const observer = new IntersectionObserver(
        ([entry]) => {
          setIsAtBottom(entry.isIntersecting)
        },
        {
          threshold: 0,
          rootMargin: "0px 0px 100px 0px",
        }
      )

      observer.observe(node)
      observerRef.current = observer
    }
  }, [])

  return { bottomRef, isAtBottom }
}
