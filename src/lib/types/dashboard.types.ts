import { ActivityLogItem } from "@/lib/helpers/activity-helper"

export interface ActivityMetadata {
  description?: string
  [key: string]: unknown
}

export interface QuickCourse {
  id: string
  title: string
  status: string
}

export interface RightPanelProps {
  activities: ActivityLogItem[]
  quickCourses: QuickCourse[]
  role?: "teacher" | "student"
}
