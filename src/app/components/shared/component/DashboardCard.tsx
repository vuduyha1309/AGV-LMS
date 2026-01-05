import { Card } from "@/app/components/ui/card"
import { cn } from "@/lib/utils"
import * as React from "react"

interface DashboardCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
}

export function DashboardCard({ className, children, ...props }: DashboardCardProps) {
  return (
    <Card
      className={cn(
        "ring-foreground/10 bg-card text-card-foreground",
        "gap-6 py-6 text-sm flex flex-col",
        "border-border shadow-xl shadow-primary/20",
        "rounded-3xl overflow-hidden",
        className
      )}
      {...props}
    >
      {children}
    </Card>
  )
}
