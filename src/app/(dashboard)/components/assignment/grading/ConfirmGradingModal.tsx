"use client"

interface ConfirmGradingModalProps {
  isOpen: boolean
  isLoading: boolean
  onConfirm: () => void
  onCancel: () => void
}

export function ConfirmGradingModal({
  isOpen,
  isLoading,
  onConfirm,
  onCancel,
}: ConfirmGradingModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-4 max-w-sm w-full mx-4 shadow-lg">
        <p className="text-gray-700 mb-4 font-medium">Xác nhận lưu kết quả?</p>
        <div className="flex gap-2">
          <button
            onClick={onCancel}
            className="flex-1 px-3 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors font-medium text-sm"
          >
            Hủy
          </button>
          <button
            onClick={onConfirm}
            disabled={isLoading}
            className="flex-1 px-3 py-2 bg-primary-blue text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {isLoading ? "Lưu..." : "Xác nhận"}
          </button>
        </div>
      </div>
    </div>
  )
}
