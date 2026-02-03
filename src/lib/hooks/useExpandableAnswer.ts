import { useState } from "react"

interface UseExpandableAnswerOptions {
  charsPerPage?: number
}

export function useExpandableAnswer(
  text: string | null | undefined,
  { charsPerPage = 1000 }: UseExpandableAnswerOptions = {}
) {
  const [displayedChars, setDisplayedChars] = useState(charsPerPage)

  const fullText = text || ""
  const totalChars = fullText.length
  const visibleText = fullText.slice(0, displayedChars)
  const hasMore = displayedChars < totalChars

  const loadMore = () => {
    setDisplayedChars((prev) => Math.min(prev + charsPerPage, totalChars))
  }

  return {
    visibleText,
    totalChars,
    displayedChars,
    hasMore,
    loadMore,
  }
}
