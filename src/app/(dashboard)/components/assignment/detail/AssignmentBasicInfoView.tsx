"use client"

import { AssignmentTagsView } from "@/app/(dashboard)/components/assignment/detail/AssignmentTagsView"
import { Switch } from "@/components/ui/switch"
import { ASSIGNMENT_STATUS_UI } from "@/lib/constants"
import { useExpandableText } from "@/lib/hooks/useExpandableText"
import { AssignmentStatus } from "@prisma/client"
import { Edit2 } from "lucide-react"

interface AssignmentBasicInfoViewProps {
  assignmentName?: string
  description?: string | null
  duration?: number | null
  maxScore?: number
  assignmentStatus?: AssignmentStatus
  canSubmitLate?: boolean
  shouldShuffleQuestions?: boolean
  tags?: string[]
  isStudent?: boolean
  onEdit?: () => void
}

export function AssignmentBasicInfoView({
  assignmentName,
  description,
  duration,
  maxScore,
  assignmentStatus,
  shouldShuffleQuestions,
  tags,
  isStudent,
  onEdit,
}: AssignmentBasicInfoViewProps) {
  const { visibleText, hasMore, loadMore, displayedLines, collapse } = useExpandableText(
    description,
    { linesPerPage: 10 }
  )
  return (
    <div className="bg-background rounded-[22px] p-6 border border-border space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <label className="block text-sm font-bold text-gray-900 mb-2">Tên bài tập</label>
          <p className="text-foreground border border-gray-200 rounded-lg p-3">
            {assignmentName || "-"}
          </p>
        </div>

        <div className="flex items-center gap-3">
          {assignmentStatus && ASSIGNMENT_STATUS_UI[assignmentStatus] && (
            <span
              className={`inline-block px-3 py-1 text-xs font-semibold rounded-lg whitespace-nowrap ${ASSIGNMENT_STATUS_UI[assignmentStatus].className}`}
            >
              {ASSIGNMENT_STATUS_UI[assignmentStatus].label}
            </span>
          )}
          {onEdit && (
            <button
              onClick={onEdit}
              className="flex items-center gap-2 px-3 py-2 bg-primary hover:bg-primary/90 rounded-lg transition-colors text-white text-sm font-semibold"
              title="Chỉnh sửa"
            >
              <Edit2 size={18} />
              Chỉnh sửa
            </button>
          )}
        </div>
      </div>

      {description && (
        <div>
          <label className="block text-sm font-bold text-gray-900 mb-2">Mô tả</label>
          <p className="text-foreground whitespace-pre-wrap border border-gray-200 rounded-lg p-3">
            {visibleText}
          </p>
          <div className="flex items-center gap-2 mt-2">
            {hasMore && (
              <button
                onClick={loadMore}
                className="text-xs font-semibold text-blue-600 hover:text-blue-700"
              >
                Xem thêm
              </button>
            )}
            {displayedLines > 10 && (
              <button
                onClick={collapse}
                className="text-xs font-semibold text-blue-600 hover:text-blue-700"
              >
                Thu gọn
              </button>
            )}
          </div>
        </div>
      )}

      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-bold text-gray-900 mb-2">Thời lượng (phút)</label>
          <p className="text-foreground border border-gray-200 rounded-lg p-3">{duration || "-"}</p>
        </div>
        <div>
          <label className="block text-sm font-bold text-gray-900 mb-2">Điểm tối đa</label>
          <p className="text-foreground border border-gray-200 rounded-lg p-3">{maxScore || "-"}</p>
        </div>
        <div>
          <label className="block text-sm font-bold text-gray-900 mb-2">Tags</label>
          <div className="text-foreground border border-gray-200 rounded-lg p-3">
            <AssignmentTagsView tags={tags} />
          </div>
        </div>
      </div>

      {!isStudent && (
        <div>
          <label className="block text-sm font-bold text-gray-900 mb-2">Xáo trộn câu hỏi</label>
          <div className="flex items-center gap-2">
            <Switch checked={shouldShuffleQuestions || false} disabled />
            <span className="text-sm text-gray-600">{shouldShuffleQuestions ? "Có" : "Không"}</span>
          </div>
        </div>
      )}
    </div>
  )
}
