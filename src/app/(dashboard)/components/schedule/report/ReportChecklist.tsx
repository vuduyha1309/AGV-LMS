import { Checkbox } from "@/app/components/ui/checkbox"
import { REPORT_CONFIG } from "@/lib/constants/report.constants"
import { ChecklistState } from "@/lib/types/report.types"
import { BookOpen, CheckCircle2, Clock, FileText, LucideIcon, MessageCircle } from "lucide-react"

interface Props {
  checklist: ChecklistState
  onToggle: (key: keyof ChecklistState) => void
}

const ITEM_ICONS: Record<keyof ChecklistState, LucideIcon> = {
  attendance: Clock,
  assignment: FileText,
  study: BookOpen,
  participation: MessageCircle,
}

export const ReportChecklist = ({ checklist, onToggle }: Props) => (
  <div className="bg-card rounded-[22px] border border-border/60 shadow-sm p-6 flex flex-col gap-6">
    {/* Header */}
    <div className="flex items-center gap-2 text-foreground">
      <CheckCircle2 size={20} strokeWidth={1.5} />
      <h4 className="font-semibold text-base">Checklist hoạt động</h4>
    </div>

    {/* List Items */}
    <div className="flex flex-col gap-3">
      {REPORT_CONFIG.CHECKLIST_ITEMS.map((item) => {
        const isChecked = checklist[item.key]
        const IconComponent = ITEM_ICONS[item.key]

        let tagClass = ""
        let iconColorClass = ""

        switch (item.key) {
          case "attendance":
            tagClass = "text-[var(--info)] bg-[var(--info)]/10 border-[var(--info)]/20"
            iconColorClass = "text-[var(--info)]"
            break
          case "assignment":
            tagClass =
              "text-[var(--completed)] bg-[var(--completed)]/10 border-[var(--completed)]/20"
            iconColorClass = "text-[var(--completed)]"
            break
          case "study":
            tagClass = "text-primary bg-primary/10 border-primary/20"
            iconColorClass = "text-primary"
            break
          case "participation":
            tagClass = "text-[var(--warning)] bg-[var(--warning)]/10 border-[var(--warning)]/20"
            iconColorClass = "text-[var(--warning)]"
            break
        }

        return (
          <div
            key={item.key}
            onClick={() => onToggle(item.key)}
            className={`flex items-center gap-3 p-3 rounded-[14px] cursor-pointer transition-all border-[0.8px] ${
              isChecked
                ? "bg-muted/40 border-primary/20"
                : "bg-transparent border-border/60 hover:bg-muted/20"
            }`}
          >
            {/* Checkbox */}
            <div className="flex items-center justify-center">
              <Checkbox
                checked={isChecked}
                className="data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground w-5 h-5 rounded-md border-muted-foreground/40"
              />
            </div>

            {/* Icon*/}
            {IconComponent && (
              <div
                className={`p-2 rounded-full flex-shrink-0 bg-background shadow-sm border border-border/40`}
              >
                <IconComponent size={16} className={iconColorClass} />
              </div>
            )}

            {/* Tag Badge*/}
            <span
              className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider border ${tagClass}`}
            >
              {item.key}
            </span>

            {/* Label Text*/}
            <span
              className={`text-sm font-medium flex-1 transition-colors ${
                isChecked
                  ? "line-through text-muted-foreground/60 decoration-muted-foreground/40"
                  : "text-foreground"
              }`}
            >
              {item.label}
            </span>
          </div>
        )
      })}
    </div>
  </div>
)
