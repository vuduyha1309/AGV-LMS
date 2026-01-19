import { AssignmentFormCard } from "@/app/(dashboard)/components/assignment/form-input/AssignmentFormCard"
import { SubmissionSettings } from "@/app/(dashboard)/components/assignment/form-input/SubmissionSettings"
import { ASSIGNMENT_PAGE_ICONS } from "@/lib/constants"

interface SubmissionSettingsCardProps {
  canSubmitLate: boolean
  shouldRequireFileUpload: boolean
  shouldShuffleQuestions: boolean
  onCanSubmitLateChange: (value: boolean) => void
  onShouldRequireFileUploadChange: (value: boolean) => void
  onShouldShuffleQuestionsChange: (value: boolean) => void
}

export function SubmissionSettingsCard({
  canSubmitLate,
  shouldRequireFileUpload,
  shouldShuffleQuestions,
  onCanSubmitLateChange,
  onShouldRequireFileUploadChange,
  onShouldShuffleQuestionsChange,
}: SubmissionSettingsCardProps) {
  return (
    <AssignmentFormCard icon={ASSIGNMENT_PAGE_ICONS.CLOCK} title="Cài đặt nộp bài">
      <SubmissionSettings
        allowLateSubmission={canSubmitLate}
        requireFileUpload={shouldRequireFileUpload}
        shouldShuffleQuestions={shouldShuffleQuestions}
        onAllowLateSubmissionChange={onCanSubmitLateChange}
        onRequireFileUploadChange={onShouldRequireFileUploadChange}
        onShouldShuffleQuestionsChange={onShouldShuffleQuestionsChange}
      />
    </AssignmentFormCard>
  )
}
