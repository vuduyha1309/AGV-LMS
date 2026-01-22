import { AssignmentFormCard } from "@/app/(dashboard)/components/assignment/form-input/AssignmentFormCard"
import { SubmissionSettings } from "@/app/(dashboard)/components/assignment/form-input/SubmissionSettings"
import { ASSIGNMENT_PAGE_ICONS } from "@/lib/constants"

interface SubmissionSettingsCardProps {
  shouldShuffleQuestions: boolean
  onShouldShuffleQuestionsChange: (value: boolean) => void
}

export function SubmissionSettingsCard({
  shouldShuffleQuestions,
  onShouldShuffleQuestionsChange,
}: SubmissionSettingsCardProps) {
  return (
    <AssignmentFormCard icon={ASSIGNMENT_PAGE_ICONS.CLOCK} title="Cài đặt nộp bài">
      <SubmissionSettings
        shouldShuffleQuestions={shouldShuffleQuestions}
        onShouldShuffleQuestionsChange={onShouldShuffleQuestionsChange}
      />
    </AssignmentFormCard>
  )
}
