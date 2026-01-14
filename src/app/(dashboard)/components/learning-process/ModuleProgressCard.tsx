"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card"

interface ModuleData {
  id: string
  title: string
  completedLessons: number
  totalLessons: number
  progress: number
}

export const ModuleProgressCard = ({ modules }: { modules: ModuleData[] }) => {
  return (
    <Card className="rounded-[22px] border-none shadow-sm bg-card">
      <CardHeader className="px-6 pt-6 pb-2">
        <CardTitle className="text-lg font-bold text-card-foreground">Tiến trình học tập</CardTitle>
      </CardHeader>

      <CardContent className="p-6 space-y-8">
        {modules.map((module) => (
          <div key={module.id} className="space-y-3">
            <div className="flex justify-between items-end">
              <span className="font-semibold text-foreground text-sm">{module.title}</span>
              <span className="text-xs font-medium text-muted-foreground">
                {module.completedLessons}/{module.totalLessons} bài học
              </span>
            </div>
            {/* Custom styled progress bar */}
            <div className="h-2.5 w-full bg-primary/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all duration-500 ease-out"
                style={{ width: `${module.progress}%` }}
              />
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
