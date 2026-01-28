import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { CURRICULUM_LABELS, LESSON_TYPE_OPTIONS } from "@/lib/constants"
import { LessonType } from "@prisma/client"
import { Plus } from "lucide-react"

interface AddLessonButtonProps {
  onSelectType: (type: LessonType) => void
}
export function AddLessonButton({ onSelectType }: AddLessonButtonProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button type="button" className="h-9 rounded-full px-5">
          <Plus className="w-3.5 h-3.5" />
          {CURRICULUM_LABELS.ADD_LESSON}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        className="w-56 rounded-2xl p-1.5 shadow-xl border-border bg-foreground"
      >
        {Object.entries(LESSON_TYPE_OPTIONS).map(([key, option]) => (
          <DropdownMenuItem
            key={key}
            onClick={() => onSelectType(key as LessonType)}
            className="gap-3 py-2.5 px-3 cursor-pointer text-input hover:bg-primary/10 hover:text-primary hover:border-primary rounded-xl font-medium"
          >
            <option.icon className="w-4 h-4" />
            {option.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
