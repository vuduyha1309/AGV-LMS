"use client"

import { User } from "lucide-react"
import Image from "next/image"

interface StudentInfoCardProps {
  student: {
    id: string
    name: string | null
    email: string
    image: string | null
  }
  submittedAt: Date | string
}

export function StudentInfoCard({ student, submittedAt }: StudentInfoCardProps) {
  const submissionDate = new Date(submittedAt)
  const formattedDate = submissionDate.toLocaleString("vi-VN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  })

  return (
    <div className="bg-white border-2 border-gray-200 rounded-lg p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Thông tin sinh viên</h2>

      <div className="flex items-start gap-4">
        <div className="flex-shrink-0">
          {student.image ? (
            <Image
              src={student.image}
              alt={student.name || "Student avatar"}
              width={48}
              height={48}
              className="rounded-full object-cover"
            />
          ) : (
            <div className="w-12 h-12 rounded-full bg-primary-blue flex items-center justify-center">
              <User className="w-6 h-6 text-white" />
            </div>
          )}
        </div>

        <div className="flex-1">
          <div className="space-y-3">
            <div>
              <p className="text-gray-900 font-semibold">{student.name || "N/A"}</p>
            </div>

            <div>
              <p className="text-sm text-gray-600">{student.email}</p>
            </div>

            <div>
              <p className="text-sm text-gray-600">Nộp bài: {formattedDate}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
