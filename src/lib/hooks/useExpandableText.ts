import { useState } from "react"

interface UseExpandableTextOptions {
  linesPerPage?: number
}

export function useExpandableText(
  text: string | null | undefined,
  { linesPerPage = 10 }: UseExpandableTextOptions = {}
) {
  const [displayedLines, setDisplayedLines] = useState(linesPerPage)

  const lines = text?.split("\n") ?? []
  const totalLines = lines.length
  const visibleLines = lines.slice(0, displayedLines)
  const hasMore = displayedLines < totalLines

  const loadMore = () => {
    setDisplayedLines((prev) => Math.min(prev + linesPerPage, totalLines))
  }

  const collapse = () => {
    setDisplayedLines(linesPerPage)
  }

  return {
    visibleText: visibleLines.join("\n"),
    totalLines,
    displayedLines,
    hasMore,
    loadMore,
    collapse,
  }
}
