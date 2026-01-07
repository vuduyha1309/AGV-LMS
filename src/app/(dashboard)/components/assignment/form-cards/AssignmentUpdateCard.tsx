import { AssignmentFormCard } from "@/app/(dashboard)/components/assignment/form-input/AssignmentFormCard"
import { AssignmentInput } from "@/app/(dashboard)/components/assignment/form-input/AssignmentInput"
import { AssignmentSelect } from "@/app/(dashboard)/components/assignment/form-input/AssignmentSelect"
import { AssignmentTextarea } from "@/app/(dashboard)/components/assignment/form-input/AssignmentTextarea"
import { Button } from "@/app/components/ui/button"
import { ASSIGNMENT_PAGE_ICONS } from "@/lib/constants"
import { formatDateToInputValue, parseInputValueToDate } from "@/lib/helpers"
import type { Course } from "@prisma/client"

interface AssignmentUpdateCardProps {
  courses: Pick<Course, "id" | "title">[] | undefined
  isLoading: boolean
  title: string
  courseId: string
  dueDate: Date | null
  instructions: string
  onTitleChange: (value: string) => void
  onCourseChange: (value: string) => void
  onDueDateChange: (value: Date | null) => void
  onInstructionsChange: (value: string) => void
  onSave?: () => void
}

export function AssignmentUpdateCard({
  courses,
  isLoading,
  title,
  courseId,
  dueDate,
  instructions,
  onTitleChange,
  onCourseChange,
  onDueDateChange,
  onInstructionsChange,
  onSave,
}: AssignmentUpdateCardProps) {
  return (
    <AssignmentFormCard title="Assignment Details">
      <div className="space-y-2 pb-4">
        <AssignmentInput
          label="Title"
          placeholder="Enter assignment title"
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
        />

        <AssignmentSelect
          label="Course"
          variant="compact"
          options={(courses ?? []).map((course) => ({
            value: course.id,
            label: course.title,
          }))}
          disabled={isLoading}
          value={courseId}
          onChange={(e) => onCourseChange(e.target.value)}
        />

        <AssignmentInput
          label="Due Date"
          type="date"
          value={formatDateToInputValue(dueDate)}
          onChange={(e) => onDueDateChange(parseInputValueToDate(e.target.value))}
        />

        <AssignmentTextarea
          label="Instructions / Content"
          variant="compact"
          placeholder="Detailed instructions for the student..."
          rows={6}
          value={instructions}
          onChange={(e) => onInstructionsChange(e.target.value)}
        />
      </div>

      <div className="flex justify-end mt-4">
        <Button
          onClick={onSave}
          className="gap-2 h-9 px-4 rounded-3xl bg-primary shadow-xl shadow-primary/20 text-primary-foreground hover:bg-primary/90 font-bold"
        >
          <ASSIGNMENT_PAGE_ICONS.SAVE className="h-4 w-4" />
          Save Assignment
        </Button>
      </div>
    </AssignmentFormCard>
  )
}
