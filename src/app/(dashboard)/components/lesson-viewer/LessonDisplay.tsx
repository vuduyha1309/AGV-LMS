"use client"

import { ReactNode } from "react"

interface LessonDisplayProps {
  children: ReactNode
}

export function LessonDisplay({ children }: LessonDisplayProps) {
  return (
    <div className="w-full aspect-video bg-foreground rounded-3xl shadow-2xl overflow-hidden relative border-4 border-card">
      {children}
    </div>
  )
}
