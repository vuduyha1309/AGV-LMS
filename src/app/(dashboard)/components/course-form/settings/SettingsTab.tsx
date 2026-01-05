"use client"

import { LogisticsSection } from "@/app/(dashboard)/components/course-form/settings/sections/LogisticsSection"
import { OptionsSection } from "@/app/(dashboard)/components/course-form/settings/sections/OptionsSection"
import { PricingSection } from "@/app/(dashboard)/components/course-form/settings/sections/PricingSection"
import { CreateCourseInput } from "@/app/(dashboard)/data/schema"
import { DashboardCard } from "@/app/components/shared/component/DashboardCard"
import { CardContent, CardDescription, CardHeader, CardTitle } from "@/app/components/ui/card"
import { UseFormReturn } from "react-hook-form"

interface SettingsTabProps {
  form: UseFormReturn<CreateCourseInput>
}

export function SettingsTab({ form }: SettingsTabProps) {
  return (
    <DashboardCard>
      <CardHeader className="gap-2 rounded-t-xl bg-muted/30 border-b p-4 md:p-8">
        <CardTitle className="font-medium text-xl">Logistics Khóa Học</CardTitle>
        <CardDescription className="text-sm text-muted-foreground">
          Cấu hình đăng ký, giá cả và cài đặt hoàn thành.
        </CardDescription>
      </CardHeader>

      <CardContent className="p-4 md:p-8 space-y-8">
        <LogisticsSection control={form.control} />
        <PricingSection control={form.control} />
        <OptionsSection control={form.control} />
      </CardContent>
    </DashboardCard>
  )
}
