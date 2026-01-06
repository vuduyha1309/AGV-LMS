import { CreateCourseInput } from "@/app/(dashboard)/data/schema"
import { CourseStatus } from "@prisma/client"
import { Control } from "react-hook-form"

export interface BaseSettingsFieldProps {
  control: Control<CreateCourseInput>
  name: keyof CreateCourseInput
  label: string
}

export type FilterStatus = CourseStatus | "ALL"
