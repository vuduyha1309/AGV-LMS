import { AssignmentFormCard } from "@/app/(dashboard)/components/assignment/form-input/AssignmentFormCard"
import { SubmissionSettings } from "@/app/(dashboard)/components/assignment/form-input/SubmissionSettings"
import { ASSIGNMENT_PAGE_ICONS } from "@/lib/constants"

interface SubmissionSettingsCardProps {
  canSubmitLate: boolean
  shouldRequireFileUpload: boolean
  onCanSubmitLateChange: (value: boolean) => void
  onShouldRequireFileUploadChange: (value: boolean) => void
}

export function SubmissionSettingsCard({
  canSubmitLate,
  shouldRequireFileUpload,
  onCanSubmitLateChange,
  onShouldRequireFileUploadChange,
}: SubmissionSettingsCardProps) {
  return (
    <AssignmentFormCard icon={ASSIGNMENT_PAGE_ICONS.CLOCK} title="Cài đặt nộp bài">
      <SubmissionSettings
        allowLateSubmission={canSubmitLate}
        requireFileUpload={shouldRequireFileUpload}
        onAllowLateSubmissionChange={onCanSubmitLateChange}
        onRequireFileUploadChange={onShouldRequireFileUploadChange}
      />
    </AssignmentFormCard>
  )
}
