import React from "react"
import { BookOpen } from "lucide-react"

export const AuthHeader = () => {
  return (
    <div className="text-center mb-8">
      <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-600 text-white mb-4 shadow-lg shadow-blue-600/30">
        <BookOpen size={24} strokeWidth={2.5} />
      </div>
      <h1 className="text-2xl font-bold text-gray-900 mb-1">AGV Academy</h1>
      <p className="text-gray-500 text-sm font-medium">Hệ thống quản lý học tập</p>
    </div>
  )
}
