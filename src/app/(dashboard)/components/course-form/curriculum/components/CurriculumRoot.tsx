"use client"

import { DashboardCard } from "@/components/shared/component/DashboardCard"
import { ReactNode } from "react"

export function CurriculumRoot({ children }: { children: ReactNode }) {
  return (
    <DashboardCard className="overflow-hidden border-none shadow-xl animate-in fade-in slide-in-from-bottom-4 duration-500">
      {children}
    </DashboardCard>
  )
}
