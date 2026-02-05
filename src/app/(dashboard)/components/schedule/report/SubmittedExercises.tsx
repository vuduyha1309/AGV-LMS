import { AssignmentStat } from "@/lib/types/report.types"
import { FileCheck } from "lucide-react"
import { Route } from "next"
import Image from "next/image"
import Link from "next/link"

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
        items.map((item) => {
          const linkHref = item.link || "#"

          return (
            <Link key={item.id} href={linkHref as Route} className="block group">
              <div className="text-sm p-3 bg-muted/30 rounded-xl border border-border/50 flex justify-between items-center group-hover:bg-muted/50 transition-colors">
                <span
                  className="truncate max-w-[200px] font-medium group-hover:text-primary group-hover:underline"
                  title={item.title}
                >
                  {item.title}
                </span>
                <span className="text-[10px] bg-secondary text-secondary-foreground px-2 py-0.5 rounded-full font-bold border border-border">
                  Đã nộp
                </span>
              </div>
            </Link>
          )
        })
      ) : (
        <div className="py-6 flex flex-col items-center justify-center text-center">
          <div className="relative w-16 h-16 mb-2 opacity-60">
            <Image
              src="/Group 62489.svg"
              alt="No Submitted Assignments"
              fill
              className="object-contain"
            />
          </div>
          <p className="text-xs text-muted-foreground italic">Chưa có bài tập nào được nộp.</p>
        </div>
      )}
    </div>
  </div>
)
