"use client"

import { ErrorDialog } from "@/app/(dashboard)/components/assignment/dialogs"
import { ConfirmGradingModal } from "@/app/(dashboard)/components/assignment/grading/ConfirmGradingModal"
import { useGradingForm } from "@/lib/hooks/grading/useGradingForm"

interface GradingFormProps {
  submissionId: string
  assignmentMaxScore?: number
  onSuccess?: (score: number, feedback: string, gradedAt: Date) => void
}

export function GradingForm({ submissionId, assignmentMaxScore, onSuccess }: GradingFormProps) {
  const {
    score,
    handleScoreChange,
    feedback,
    setFeedback,
    isLoading,
    error,
    showErrorDialog,
    setShowErrorDialog,
    isConfirming,
    setIsConfirming,
    handleSubmit,
    scoreError,
  } = useGradingForm({ submissionId, assignmentMaxScore, onSuccess })

  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Điểm số</label>
          <div className="flex items-center gap-2">
            <input
              type="number"
              min="1"
              max={assignmentMaxScore ?? 100}
              value={score}
              onChange={(e) => handleScoreChange(e.currentTarget.value)}
              disabled={isLoading}
              placeholder="Nhập điểm số"
              className={`flex-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 disabled:bg-gray-100 disabled:cursor-not-allowed ${
                scoreError
                  ? "border-red-500 focus:ring-red-500"
                  : "border-gray-300 focus:ring-primary-blue"
              }`}
            />
            <span className="text-sm font-medium text-gray-500">/{assignmentMaxScore ?? 100}</span>
          </div>
          {scoreError && <p className="mt-1 text-sm text-red-600">{scoreError}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Nhận xét</label>
          <textarea
            rows={4}
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            disabled={isLoading}
            placeholder="Nhập nhận xét..."
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-blue disabled:bg-gray-100 disabled:cursor-not-allowed"
          />
        </div>

        <button
          type="submit"
          disabled={isLoading || !score}
          className="w-full bg-primary-blue text-white font-medium py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {isLoading ? "Đang lưu..." : isConfirming ? "Xác nhận lưu" : "Lưu kết quả"}
        </button>
      </form>

      <ConfirmGradingModal
        isOpen={isConfirming}
        isLoading={isLoading}
        onConfirm={() => handleSubmit()}
        onCancel={() => setIsConfirming(false)}
      />

      <ErrorDialog open={showErrorDialog} onOpenChange={setShowErrorDialog} message={error || ""} />
    </>
  )
}
