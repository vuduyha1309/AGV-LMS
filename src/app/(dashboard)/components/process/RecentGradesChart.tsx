"use client"

import { AllGradesDialog } from "@/app/(dashboard)/components/process/AllGradesDialog"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartConfig, ChartContainer, ChartTooltip } from "@/components/ui/chart"
import { STUDENT_PROGRESS_UI } from "@/lib/constants/student-progress.constants"
import { ArrowUpRight } from "lucide-react"
import { useState } from "react"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"

interface GradeData {
  id: string
  title: string
  score: number
  maxScore: number
  percentage: number
}

const chartConfig = {
  score: {
    label: "Điểm số",
    color: "var(--primary)",
  },
} satisfies ChartConfig

export const RecentGradesCard = ({ grades }: { grades: GradeData[] }) => {
  const { GRADES } = STUDENT_PROGRESS_UI
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  return (
    <>
      <Card className="border shadow-sm h-full bg-card flex flex-col rounded-[22px]">
        <CardHeader className="px-6 pt-6 pb-0 flex flex-row items-start justify-between space-y-0">
          <div className="space-y-1">
            <CardTitle className="text-base font-medium text-foreground opacity-90">
              {GRADES.TITLE}
            </CardTitle>
            <CardDescription>{GRADES.SUBTITLE}</CardDescription>
          </div>

          <Button
            variant="ghost"
            size="sm"
            className="text-xs text-primary hover:text-primary/80 hover:bg-primary/5 h-8 gap-1 px-2"
            onClick={() => setIsDialogOpen(true)}
          >
            Xem tất cả <ArrowUpRight className="w-3 h-3" />
          </Button>
        </CardHeader>

        <CardContent className="p-6 flex-1 min-h-0">
          {grades.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-muted-foreground text-sm">
              <p>{GRADES.EMPTY}</p>
            </div>
          ) : (
            <div className="h-full w-full">
              <ChartContainer config={chartConfig} className="h-full w-full aspect-auto">
                <BarChart
                  accessibilityLayer
                  data={grades}
                  margin={{ top: 20, bottom: 0, left: -20, right: 10 }}
                >
                  <CartesianGrid vertical={false} strokeDasharray="3 3" />

                  <XAxis
                    dataKey="title"
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) => {
                      return value.length > 8 ? `${value.slice(0, 8)}..` : value
                    }}
                    className="text-[10px]"
                    dy={10}
                  />

                  <YAxis
                    type="number"
                    domain={[0, 100]}
                    hide={false}
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 10, fill: "var(--muted-foreground)" }}
                    unit="%"
                    width={35}
                  />

                  <ChartTooltip
                    cursor={false}
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0].payload as GradeData
                        return (
                          <div className="rounded-lg border bg-background p-2 shadow-sm">
                            <div className="grid grid-cols-2 gap-2 text-xs">
                              <span className="font-medium text-muted-foreground">Bài tập:</span>
                              <span className="font-bold text-foreground col-span-1">
                                {data.title}
                              </span>

                              <span className="font-medium text-muted-foreground">Điểm:</span>
                              <span className="font-bold text-primary">
                                {data.score} / {data.maxScore}
                              </span>
                            </div>
                          </div>
                        )
                      }
                      return null
                    }}
                  />

                  <Bar
                    dataKey="percentage"
                    fill="var(--primary)"
                    radius={[4, 4, 0, 0]}
                    barSize={40}
                  />
                </BarChart>
              </ChartContainer>
            </div>
          )}
        </CardContent>
      </Card>

      <AllGradesDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} />
    </>
  )
}
