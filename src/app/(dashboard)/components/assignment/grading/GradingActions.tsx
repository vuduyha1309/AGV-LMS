"use client"

import { FILE_UPLOAD_ICONS } from "@/lib/constants/icons.constants"

export function GradingActions() {
  const handleDownloadSubmission = () => {
    alert("Chức năng tải xuống bài nộp sẽ được cập nhật")
  }

  const handleViewProfile = () => {
    alert("Chức năng xem hồ sơ sinh viên sẽ được cập nhật")
  }

  return (
    <div className="bg-background rounded-[22px] p-4 border border-border">
      <div className="flex flex-col gap-2">
        <button
          onClick={handleDownloadSubmission}
          className="flex items-center justify-center gap-2 px-3 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 rounded-lg transition-colors border border-blue-200"
          title="Tải xuống bài nộp"
        >
          <FILE_UPLOAD_ICONS.DOWNLOAD size={16} />
          Tải xuống
        </button>
        <button
          onClick={handleViewProfile}
          className="flex items-center justify-center gap-2 px-3 py-2 text-sm font-medium text-purple-600 hover:bg-purple-50 rounded-lg transition-colors border border-purple-200"
          title="Xem hồ sơ sinh viên"
        >
          <FILE_UPLOAD_ICONS.UPLOAD size={16} />
          Hồ sơ
        </button>
      </div>
    </div>
  )
}
