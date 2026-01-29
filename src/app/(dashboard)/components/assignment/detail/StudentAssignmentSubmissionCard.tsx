"use client"

import { useState } from "react"

interface StudentAssignmentSubmissionCardProps {
  onSubmit?: (notes: string) => Promise<void>
  isLoading?: boolean
}

export function StudentAssignmentSubmissionCard({
  onSubmit,
  isLoading = false,
}: StudentAssignmentSubmissionCardProps) {
  const [notes, setNotes] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async () => {
    if (isSubmitting || !onSubmit) return

    setIsSubmitting(true)
    try {
      await onSubmit(notes)
      setNotes("")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 space-y-6">
      <div className="flex justify-end gap-3">
        <button
          onClick={handleSubmit}
          disabled={isSubmitting || isLoading}
          className="px-6 py-2 bg-primary-blue text-white font-medium rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting || isLoading ? "Đang nộp..." : "Nộp bài"}
        </button>
      </div>
    </div>
  )
}
