import { AssignmentStat } from "@/lib/types/report.types"
import { FileCheck } from "lucide-react"

interface SubmittedExercisesProps {
  items: AssignmentStat[]
}

export const SubmittedExercises = ({ items }: SubmittedExercisesProps) => (
  <div className="bg-card rounded-[22px] border border-border/60 shadow-sm p-6 flex flex-col gap-6">
    <div className="flex items-center gap-2 text-foreground">
      <FileCheck size={20} strokeWidth={1.5} className="text-[hsl(var(--chart-2))]" />
      <h4 className="font-semibold text-base">Bài tập đã nộp</h4>
    </div>
    <div className="flex flex-col gap-2">
      {items.length > 0 ? (
        items.map((item) => (
          <div
            key={item.id}
            className="text-sm p-3 bg-muted/30 rounded-xl border border-border/50 flex justify-between items-center"
          >
            <span className="truncate max-w-[200px] font-medium" title={item.title}>
              {item.title}
            </span>
            <span className="text-[10px] bg-secondary text-secondary-foreground px-2 py-0.5 rounded-full font-bold border border-border">
              Đã nộp
            </span>
          </div>
        ))
      ) : (
        <span className="text-sm text-muted-foreground italic text-center py-2">
          Chưa nộp bài nào
        </span>
      )}
    </div>
  </div>
)
