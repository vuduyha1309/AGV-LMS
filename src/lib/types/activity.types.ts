import { EntityType, LogAction } from "@prisma/client"
import { LucideIcon } from "lucide-react"

export interface ActivityMetadata {
  description?: string
  title?: string
  studentName?: string
  assignmentTitle?: string
  score?: number
  maxScore?: number
  targetEmail?: string
  [key: string]: unknown
}

export interface ActivityLogItem {
  id: string
  action: LogAction
  entityType: EntityType
  createdAt: Date
  metadata: unknown
}

export interface FormattedActivity {
  id: string
  icon: LucideIcon
  color: string
  label: string
  timeString: string
  detailText: string
}
