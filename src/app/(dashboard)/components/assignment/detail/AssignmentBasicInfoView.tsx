"use client"

import { AssignmentTagsView } from "@/app/(dashboard)/components/assignment/detail/AssignmentTagsView"
import { Switch } from "@/components/ui/switch"
import { ASSIGNMENT_STATUS_UI, LINK_COLORS } from "@/lib/constants"
import { useExpandableText } from "@/lib/hooks/assignment/useExpandableText"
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
      <div>
        <div className="flex items-center justify-between gap-4 mb-2 ">
          <label className="text-sm font-bold text-gray-900">Tên bài tập</label>
          <div className="flex items-center gap-3">
            {assignmentStatus && ASSIGNMENT_STATUS_UI[assignmentStatus] && (
              <span
                className={`flex items-center px-3 py-2 text-xs font-semibold rounded-lg whitespace-nowrap ${ASSIGNMENT_STATUS_UI[assignmentStatus].className}`}
              >
                {ASSIGNMENT_STATUS_UI[assignmentStatus].label}
              </span>
            )}
            {onEdit && (
              <button
                onClick={onEdit}
                className="flex items-center gap-2 px-3 py-2 bg-primary hover:bg-primary/90 rounded-lg transition-colors text-white text-xs font-semibold"
                title="Chỉnh sửa"
              >
                <Edit2 size={16} />
                Chỉnh sửa
              </button>
            )}
          </div>
        </div>
        <p className="text-foreground border border-gray-200 rounded-lg p-3 w-1/2">
          {assignmentName || "-"}
        </p>
      </div>

      {description && (
        <div>
          <label className="block text-sm font-bold text-gray-900 mb-2">Mô tả</label>
          <p className="text-foreground whitespace-pre-wrap border border-gray-200 rounded-lg p-3">
            {visibleText}
          </p>
          <div className="flex items-center gap-2 mt-2">
            {hasMore && (
              <button onClick={loadMore} className={`text-xs font-semibold ${LINK_COLORS.PRIMARY}`}>
                Xem thêm
              </button>
            )}
            {displayedLines > 10 && (
              <button onClick={collapse} className={`text-xs font-semibold ${LINK_COLORS.PRIMARY}`}>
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
