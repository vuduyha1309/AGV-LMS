"use client"

import { Button } from "@/app/components/ui/button"

type PromptCardProps = {
  title: string
  description: string
  buttonLabel: string
  onButtonClick?: () => void
  className?: string
}

export function PromptCard({
  title,
  description,
  buttonLabel,
  onButtonClick,
  className = "",
}: PromptCardProps) {
  return (
    <div className={`bg-slate-900 text-white rounded-[22px] p-4 space-y-3 ${className}`}>
      <p className="font-semibold">{title}</p>
      <p className="text-xs text-slate-300 leading-relaxed">{description}</p>
      <Button
        variant="ghost"
        className="w-full text-white hover:bg-slate-800"
        size="sm"
        onClick={onButtonClick}
      >
        {buttonLabel}
      </Button>
    </div>
  )
}
