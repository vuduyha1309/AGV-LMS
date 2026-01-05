import { Badge } from "@/app/components/ui/badge"
import { cn } from "@/lib/utils"
import { CourseStatus, SubmissionStatus } from "@prisma/client"

type StatusVariant = "default" | "secondary" | "destructive" | "outline"

interface StatusConfig {
  label: string
  variant: StatusVariant
}

interface StatusBadgeProps<T extends string> {
  status: T
  config: Record<T, StatusConfig>
  className?: string
}

export function StatusBadge<T extends string>({ status, config, className }: StatusBadgeProps<T>) {
  const statusConfig = config[status]

  if (!statusConfig) {
    return null
  }

  return (
    <Badge
      variant={statusConfig.variant}
      className={cn("uppercase text-[10px] font-bold h-5", className)}
    >
      {statusConfig.label}
    </Badge>
  )
}

export const COURSE_STATUS_CONFIG: Record<CourseStatus, StatusConfig> = {
  PUBLISHED: { label: "PUBLISHED", variant: "default" },
  DRAFT: { label: "DRAFT", variant: "secondary" },
  ARCHIVED: { label: "ARCHIVED", variant: "outline" },
}

export const SUBMISSION_STATUS_CONFIG: Record<SubmissionStatus, StatusConfig> = {
  PENDING: { label: "Đang chờ", variant: "outline" },
  SUBMITTED: { label: "Đã nộp", variant: "default" },
  GRADED: { label: "Đã chấm", variant: "secondary" },
  LATE: { label: "Muộn", variant: "destructive" },
}

export function CourseStatusBadge({ status }: { status: CourseStatus }) {
  return <StatusBadge status={status} config={COURSE_STATUS_CONFIG} />
}

export function SubmissionStatusBadge({ status }: { status: SubmissionStatus }) {
  return <StatusBadge status={status} config={SUBMISSION_STATUS_CONFIG} />
}
