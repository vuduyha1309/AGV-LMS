"use client"

import updateGrading from "@/app/(dashboard)/data/mutations/submission/update-grading.mutation"
import { Button } from "@/app/components/ui/button"
import { useMutation } from "@blitzjs/rpc"
import { FileDown, History, User } from "lucide-react"
import { useState } from "react"

interface GradingCardProps {
  submissionId: string
  studentId: string
}

export function GradingCard({ submissionId }: GradingCardProps) {
  const [score, setScore] = useState<number | "">("")
  const [feedback, setFeedback] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [updateGradingMutation] = useMutation(updateGrading)

  const handleSubmit = async () => {
    if (score === "" || score < 0 || score > 100) {
      alert("Vui lòng nhập điểm số hợp lệ (0-100)")
      return
    }

    setIsSubmitting(true)
    try {
      await updateGradingMutation({
        submissionId: submissionId,
        score: Number(score),
        feedback,
      })
      alert("Lưu đánh giá thành công!")
      setScore("")
      setFeedback("")
    } catch (error) {
      console.error("Error saving grading:", error)
      alert("Lỗi khi lưu đánh giá")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="bg-white border-2 border-gray-200 rounded-lg p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Chấm điểm</h2>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Điểm số (0-100)</label>
            <input
              type="number"
              min="0"
              max="100"
              placeholder="Nhập điểm"
              value={score}
              onChange={(e) => setScore(e.target.value === "" ? "" : Number(e.target.value))}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Nhận xét</label>
            <textarea
              placeholder="Viết nhận xét cho bài làm..."
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            />
          </div>

          <Button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-lg flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
              />
            </svg>
            Gửi đánh giá
          </Button>
        </div>
      </div>

      {/* Thao tác nhanh */}
      <div className="bg-white border-2 border-gray-200 rounded-lg p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Thao tác nhanh</h2>

        <div className="space-y-2">
          <button className="w-full flex items-center gap-3 px-4 py-3 text-left text-gray-700 hover:bg-gray-50 rounded-lg border border-gray-200 transition-colors">
            <FileDown className="w-5 h-5 text-gray-500" />
            <span>Tải xuống bài nộp</span>
          </button>

          <button className="w-full flex items-center gap-3 px-4 py-3 text-left text-gray-700 hover:bg-gray-50 rounded-lg border border-gray-200 transition-colors">
            <History className="w-5 h-5 text-gray-500" />
            <span>Xem lịch sử chấm</span>
          </button>

          <button className="w-full flex items-center gap-3 px-4 py-3 text-left text-gray-700 hover:bg-gray-50 rounded-lg border border-gray-200 transition-colors">
            <User className="w-5 h-5 text-gray-500" />
            <span>Xem hồ sơ sinh viên</span>
          </button>
        </div>
      </div>
    </div>
  )
}
