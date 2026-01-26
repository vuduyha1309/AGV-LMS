"use client"

import { Switch } from "@/components/ui/switch"

interface FileUploadSectionProps {
  shouldRequireFileUpload: boolean
  onToggle: (checked: boolean) => void
}

export function FileUploadSection({ shouldRequireFileUpload, onToggle }: FileUploadSectionProps) {
  return (
    <div className="flex flex-col gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
      <div className="flex flex-col">
        <label className="text-sm font-semibold text-gray-700">Yêu cầu tải file</label>
        <p className="text-xs text-gray-500 mt-1">Học sinh phải tải lên file để trả lời câu hỏi</p>
      </div>
      <Switch checked={shouldRequireFileUpload ?? false} onCheckedChange={onToggle} />
    </div>
  )
}
