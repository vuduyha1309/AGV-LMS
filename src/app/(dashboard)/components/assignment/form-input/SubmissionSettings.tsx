"use client"

import { Switch } from "@/app/components/ui/switch"
import { ASSIGNMENT_PAGE_ICONS } from "@/lib/constants"

interface SubmissionSettingItemProps {
  label: string
  description: string
  checked: boolean
  onCheckedChange: (checked: boolean) => void
}

function SubmissionSettingItem({
  label,
  description,
  checked,
  onCheckedChange,
}: SubmissionSettingItemProps) {
  return (
    <div className="flex items-start justify-between p-4 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors">
      <div className="flex-1">
        <div className="text-sm font-medium text-gray-900">{label}</div>
        <p className="text-xs text-gray-600 mt-2">{description}</p>
      </div>
      <div className="flex items-center gap-2 ml-4 flex-shrink-0">
        <Switch checked={checked} onCheckedChange={onCheckedChange} />
        {checked ? (
          <ASSIGNMENT_PAGE_ICONS.EYE className="h-4 w-4 text-gray-500" />
        ) : (
          <ASSIGNMENT_PAGE_ICONS.EYE_OFF className="h-4 w-4 text-gray-500" />
        )}
      </div>
    </div>
  )
}

interface SubmissionSettingsProps {
  allowLateSubmission: boolean
  requireFileUpload: boolean
  shouldShuffleQuestions: boolean
  onAllowLateSubmissionChange: (value: boolean) => void
  onRequireFileUploadChange: (value: boolean) => void
  onShouldShuffleQuestionsChange: (value: boolean) => void
}

export function SubmissionSettings({
  allowLateSubmission,
  requireFileUpload,
  shouldShuffleQuestions,
  onAllowLateSubmissionChange,
  onRequireFileUploadChange,
  onShouldShuffleQuestionsChange,
}: SubmissionSettingsProps) {
  return (
    <div className="space-y-4">
      <SubmissionSettingItem
        label="Cho phép nộp muộn"
        description="Học sinh có thể nộp bài sau hạn chót"
        checked={allowLateSubmission}
        onCheckedChange={onAllowLateSubmissionChange}
      />
      <SubmissionSettingItem
        label="Yêu cầu tải tệp lên"
        description="Học sinh phải tải tệp lên để nộp bài"
        checked={requireFileUpload}
        onCheckedChange={onRequireFileUploadChange}
      />
      <SubmissionSettingItem
        label="Trộn câu hỏi"
        description="Các câu hỏi sẽ được hiển thị theo thứ tự ngẫu nhiên cho học sinh"
        checked={shouldShuffleQuestions}
        onCheckedChange={onShouldShuffleQuestionsChange}
      />
    </div>
  )
}
