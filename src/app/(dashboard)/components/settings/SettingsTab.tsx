"use client"

import { LogisticsSection } from "@/app/(dashboard)/components/settings/LogisticsSection"
import { OptionsSection } from "@/app/(dashboard)/components/settings/OptionsSection"
import { PricingSection } from "@/app/(dashboard)/components/settings/PricingSection"
import { CreateCourseInput } from "@/app/(dashboard)/data/schema"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/app/components/ui/card"
import { UseFormReturn } from "react-hook-form"

// Import các section con

interface SettingsTabProps {
  form: UseFormReturn<CreateCourseInput>
}

export function SettingsTab({ form }: SettingsTabProps) {
  return (
    <Card className="ring-foreground/10 bg-card text-card-foreground gap-6 py-6 text-sm flex flex-col border-border shadow-xl shadow-primary/20 rounded-3xl overflow-hidden">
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
    </Card>
  )
}
