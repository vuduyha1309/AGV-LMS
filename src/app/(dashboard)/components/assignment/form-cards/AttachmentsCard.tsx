import {
  AssignmentFormCard,
  DocumentUpload,
} from "@/app/(dashboard)/components/assignment/form-input"
import { ASSIGNMENT_PAGE_ICONS } from "@/lib/constants"

export function AttachmentsCard() {
  return (
    <AssignmentFormCard icon={ASSIGNMENT_PAGE_ICONS.UPLOAD} title="Tài liệu đính kèm">
      <DocumentUpload />
    </AssignmentFormCard>
  )
}
