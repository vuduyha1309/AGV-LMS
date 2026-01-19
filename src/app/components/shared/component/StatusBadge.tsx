import { Badge } from "@/app/components/ui/badge"
import {
  COURSE_STATUS_CONFIG,
  SUBMISSION_STATUS_CONFIG,
} from "@/lib/constants/course-list.constants"
import { cn } from "@/lib/utils"
import { CourseStatus, SubmissionStatus } from "@prisma/client"

type StatusVariant = "default" | "secondary" | "destructive" | "outline"

export interface StatusConfig {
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
      className={cn("uppercase text-[10px] font-bold h-5 whitespace-nowrap", className)}
    >
      {statusConfig.label}
    </Badge>
  )
}

export function CourseStatusBadge({ status }: { status: CourseStatus }) {
  return <StatusBadge status={status} config={COURSE_STATUS_CONFIG} />
}

export function SubmissionStatusBadge({ status }: { status: SubmissionStatus }) {
  return <StatusBadge status={status} config={SUBMISSION_STATUS_CONFIG} />
}
