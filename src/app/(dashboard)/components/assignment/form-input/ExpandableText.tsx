"use client"

import { ASSIGNMENT_PAGE_ICONS } from "@/lib/constants"
import { useState } from "react"

interface ExpandableTextProps {
  text: string | null
  maxChars?: number
  className?: string
}

export function ExpandableText({ text, maxChars = 500, className = "" }: ExpandableTextProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  if (!text) return null

  const displayText = isExpanded ? text : text.substring(0, maxChars)

  return (
    <div className="space-y-2">
      <p className={className}>{displayText}</p>
      <div className="flex items-center gap-2">
        {!isExpanded && text.length > maxChars && (
          <button
            onClick={() => setIsExpanded(true)}
            className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:text-primary/80 transition-colors duration-200"
          >
            <ASSIGNMENT_PAGE_ICONS.CHEVRON_DOWN className="h-4 w-4" />
            Xem thêm
          </button>
        )}
        {isExpanded && (
          <button
            onClick={() => setIsExpanded(false)}
            className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:text-primary/80 transition-colors duration-200"
          >
            <ASSIGNMENT_PAGE_ICONS.CHEVRON_UP className="h-4 w-4" />
            Thu gọn
          </button>
        )}
      </div>
    </div>
  )
}
