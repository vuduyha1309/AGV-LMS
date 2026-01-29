"use client"

import { QuestionTypeToggle } from "@/app/(dashboard)/components/assignment/form-cards/questions/QuestionTypeToggle"
import { Button } from "@/components/ui/button"
import { ASSIGNMENT_PAGE_ICONS } from "@/lib/constants/icons.constants"
import { QuestionType } from "@/lib/types/question.types"

interface QuestionHeaderProps {
  order: number
  activeType: QuestionType
  onTypeChange: (type: QuestionType) => void
  onDelete: () => void
  hideDelete?: boolean
}

export function QuestionHeader({
  order,
  activeType,
  onTypeChange,
  onDelete,
  hideDelete,
}: QuestionHeaderProps) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center border-2 border-gray-400 rounded-full text-sm font-semibold text-gray-700">
        {order}
      </div>

      <QuestionTypeToggle activeType={activeType} onTypeChange={onTypeChange} />

      <div className="ml-auto">
        {!hideDelete && (
          <Button
            onClick={onDelete}
            variant="ghost"
            size="sm"
            className="text-red-500 h-8 w-8 p-0 hover:bg-red-50"
          >
            <ASSIGNMENT_PAGE_ICONS.TRASH className="h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  )
}
