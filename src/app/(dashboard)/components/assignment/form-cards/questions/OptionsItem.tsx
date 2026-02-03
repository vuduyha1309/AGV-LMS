import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ASSIGNMENT_PAGE_ICONS } from "@/lib/constants"
import { ASSIGNMENT_VALIDATION } from "@/lib/constants/assignment.constants"
import { indexToLetter } from "@/lib/helpers/upload-assignment-files"

interface OptionItemProps {
  opt: string
  idx: number
  isSelected: boolean
  questionId: string | number | undefined
  onSelectAnswer: (value: string, index: number) => void
  onUpdateOption: (index: number, value: string) => void
  onDeleteOption: (index: number) => void
}

export function OptionItem({
  opt,
  idx,
  isSelected,
  questionId,
  onSelectAnswer,
  onUpdateOption,
  onDeleteOption,
}: OptionItemProps) {
  return (
    <div className={`flex items-center gap-2 p-2 rounded-lg transition-all `}>
      <label className="flex items-center gap-2 cursor-pointer flex-1 min-w-0">
        <input
          type="radio"
          name={`answer-${questionId}`}
          checked={isSelected}
          onChange={() => onSelectAnswer(indexToLetter(idx).toLowerCase(), idx)}
          className="flex-shrink-0 accent-blue-500"
        />
        <span className="text-sm font-medium text-gray-600 flex-shrink-0 min-w-fit">
          {indexToLetter(idx)}:
        </span>
        <div className="flex-1 min-w-0 flex items-end gap-2">
          <div className="flex-1 min-w-0">
            <Input
              value={opt}
              onChange={(e) => onUpdateOption(idx, e.target.value)}
              placeholder="Nhập lựa chọn"
              className="text-sm"
              maxLength={ASSIGNMENT_VALIDATION.QUESTION_OPTION_MAX_LENGTH}
            />
          </div>
          {opt?.length === ASSIGNMENT_VALIDATION.QUESTION_OPTION_MAX_LENGTH && (
            <span className="text-xs text-gray-500 flex-shrink-0 whitespace-nowrap">
              ({opt.length}/{ASSIGNMENT_VALIDATION.QUESTION_OPTION_MAX_LENGTH})
            </span>
          )}
          <Button
            onClick={() => onDeleteOption(idx)}
            variant="ghost"
            size="sm"
            className="flex-shrink-0 text-red-500 hover:bg-red-50 h-8 w-8 p-0"
          >
            <ASSIGNMENT_PAGE_ICONS.TRASH className="h-3.5 w-3.5" />
          </Button>
        </div>
      </label>
    </div>
  )
}
