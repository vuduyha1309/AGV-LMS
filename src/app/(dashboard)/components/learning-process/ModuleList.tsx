"use client"

import { Fragment } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card"
import { Separator } from "@/app/components/ui/separator"
import { Progress } from "@/app/components/ui/progress"

interface ModuleData {
  id: string
  title: string
  completedLessons: number
  totalLessons: number
  progress: number
  isCompleted?: boolean
}

interface ModuleListProps {
  modules: ModuleData[]
}

const ModuleItem = ({
  title,
  completed,
  total,
  progress,
}: {
  title: string
  completed: number
  total: number
  progress: number
}) => (
  <div className="space-y-2 py-2">
    <div className="flex justify-between items-end">
      <div>
        <h4 className="font-medium text-sm">{title}</h4>
        <p className="text-xs text-muted-foreground mt-0.5">
          {completed}/{total} bài học
        </p>
      </div>
      <span className="text-xs font-bold">{progress}%</span>
    </div>
    <Progress value={progress} className="h-2" />
  </div>
)

export const ModuleList = ({ modules }: ModuleListProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Tiến trình học tập</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {modules.map((module, index) => (
          <Fragment key={module.id}>
            <ModuleItem
              title={module.title}
              completed={module.completedLessons}
              total={module.totalLessons}
              progress={module.progress}
            />

            {index < modules.length - 1 && <Separator className="mt-4" />}
          </Fragment>
        ))}
      </CardContent>
    </Card>
  )
}
