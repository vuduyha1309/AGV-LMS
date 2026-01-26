"use client"

import { ASSIGNMENT_PAGE_ICONS } from "@/lib/constants"
import { useState } from "react"
interface ExpandableTextProps {
  text: string | null
  maxLines?: number
  className?: string
}

export function ExpandableText({ text, maxLines = 5, className = "" }: ExpandableTextProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  if (!text) return null

  const lines = text.split("\n")
  const isLong = lines.length > maxLines

  if (!isLong) {
    return <p className={className}>{text}</p>
  }

  const displayText = isExpanded ? text : lines.slice(0, maxLines).join("\n")

  return (
    <div className="space-y-2">
      <p className={`${className} ${!isExpanded ? "line-clamp-5" : ""}`}>{displayText}</p>
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
      >
        {isExpanded ? (
          <>
            <ASSIGNMENT_PAGE_ICONS.CHEVRON_UP className="h-4 w-4" />
            Thu gọn
          </>
        ) : (
          <>
            <ASSIGNMENT_PAGE_ICONS.CHEVRON_DOWN className="h-4 w-4" />
            Xem thêm
          </>
        )}
      </button>
    </div>
  )
}
