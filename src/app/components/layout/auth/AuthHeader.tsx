import React from "react"
import { BookOpen } from "lucide-react"

export const AuthHeader = () => {
  return (
    <div className="text-center">
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground mb-4 shadow-lg shadow-primary/30">
        <BookOpen size={32} strokeWidth={2.5} />
      </div>

      <h1 className="text-3xl font-bold text-header-title mb-2 tracking-tight">AGV Academy</h1>

      <p className="text-header-subtitle text-base font-normal">Hệ thống quản lý học tập</p>
    </div>
  )
}
