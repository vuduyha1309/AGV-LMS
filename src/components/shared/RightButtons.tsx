"use client"

import { ReactNode } from "react"

interface RightButton {
  label: string
  icon?: ReactNode
  onClick?: () => void
}

interface RightButtonsProps {
  buttons?: RightButton[]
}

export default function RightButtons({ buttons }: RightButtonsProps) {
  if (!buttons || buttons.length === 0) return null

  return (
    <div className="flex items-center gap-2 flex-shrink-0">
      {buttons.map((btn, index) => (
        <button
          key={index}
          onClick={btn.onClick}
          className="text-gray-700 px-3 py-1 rounded-full text-sm hover:bg-gray-50 transition-colors flex items-center gap-2 border border-gray-200"
        >
          {btn.icon && <span className="w-5 h-5">{btn.icon}</span>}
          {btn.label}
        </button>
      ))}
    </div>
  )
}
