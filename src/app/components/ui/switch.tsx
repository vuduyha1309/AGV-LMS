"use client"

import { Circle } from "lucide-react"
import * as React from "react"

import { cn } from "@/lib/utils"

interface SwitchProps {
  checked?: boolean
  onCheckedChange?: (checked: boolean) => void
  disabled?: boolean
  className?: string
}

const Switch = React.forwardRef<HTMLButtonElement, SwitchProps>(
  ({ checked = false, onCheckedChange, disabled = false, className }, ref) => (
    <button
      ref={ref}
      onClick={() => !disabled && onCheckedChange?.(!checked)}
      disabled={disabled}
      className={cn(
        "inline-flex items-center justify-center h-6 w-11 rounded-full border-2 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed",
        checked ? "bg-blue-600 border-blue-600" : "bg-gray-200 border-gray-200",
        className
      )}
      aria-pressed={checked}
    >
      <Circle
        className={cn(
          "h-4 w-4 transition-all",
          checked ? "text-white translate-x-2" : "text-gray-400 -translate-x-2"
        )}
        fill="currentColor"
      />
    </button>
  )
)
Switch.displayName = "Switch"

export { Switch }
export type { SwitchProps }
