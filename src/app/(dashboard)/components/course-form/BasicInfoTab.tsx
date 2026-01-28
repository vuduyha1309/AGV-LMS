"use client"

import { BasicInfo } from "@/app/(dashboard)/components/course-form/basic-info/BasicInfo"
import { CreateCourseInput } from "@/app/(dashboard)/data/schema"
import { FormMode } from "@/lib/constants"
import { UseFormReturn } from "react-hook-form"

interface BasicInfoTabProps {
  form: UseFormReturn<CreateCourseInput>
  mode?: FormMode
}

export function BasicInfoTab({ form, mode }: BasicInfoTabProps) {
  return (
    <BasicInfo.Root form={form} mode={mode}>
      <BasicInfo.Header />
      <BasicInfo.Fields />
    </BasicInfo.Root>
  )
}
