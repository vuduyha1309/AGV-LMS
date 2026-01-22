"use client"

import { formatDateWithTime } from "@/lib/helpers"

interface StudentInfoCardProps {
  student: {
    id: string
    name: string | null
    email: string | null
    image: string | null
  }
  submittedAt: Date | null
}

export function StudentInfoCard({ student, submittedAt }: StudentInfoCardProps) {
  return (
    <div className="bg-background rounded-[22px] p-6 border border-border">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 bg-avatar-bg text-slate-700 rounded-full flex items-center justify-center text-lg font-bold flex-shrink-0">
          {student.name?.charAt(0).toUpperCase() ?? "-"}
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900">{student.name || "-"}</h3>
          <p className="text-sm text-gray-600">{student.email || "-"}</p>
          {submittedAt && (
            <p className="text-xs text-gray-500 mt-2">
              Nộp bài lúc: <span className="font-medium">{formatDateWithTime(submittedAt)}</span>
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
