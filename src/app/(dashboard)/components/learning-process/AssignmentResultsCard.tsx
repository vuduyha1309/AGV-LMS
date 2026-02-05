"use client"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { formatDate } from "@/lib/helpers/format-date"
import { getScoreColor } from "@/lib/helpers/score-color.helper"
import { cn } from "@/lib/utils"
import Image from "next/image"

interface AssignmentData {
  id: string
  title: string
  maxScore: number
  deadline: Date | null
  score: number | null
  status: string
  feedback: string | null
  submittedAt: Date | null
}

export const AssignmentResultsCard = ({ assignments }: { assignments: AssignmentData[] }) => {
  return (
    <Card className="rounded-[22px] border-none shadow-sm bg-card h-full">
      <CardHeader className="px-6 pt-6 pb-2">
        <CardTitle className="text-lg font-bold text-card-foreground">Bài tập & Điểm số</CardTitle>
      </CardHeader>

      <CardContent className="p-6 space-y-4">
        {assignments.length === 0 && (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <div className="relative w-20 h-20 mb-3 opacity-80">
              <Image src="/Group 62469.svg" alt="No Assignments" fill className="object-contain" />
            </div>
            <p className="text-muted-foreground text-sm">Chưa có bài tập nào.</p>
          </div>
        )}

        {assignments.map((assign) => {
          const colors = getScoreColor(assign.score || 0, assign.maxScore)

          return (
            <div
              key={assign.id}
              className="border border-border rounded-[14px] p-5 hover:border-primary/20 transition-colors"
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h4 className="font-semibold text-foreground text-[15px]">{assign.title}</h4>
                  <p className="text-xs text-muted-foreground mt-1">
                    {assign.submittedAt
                      ? `Nộp ngày: ${formatDate(assign.submittedAt)}`
                      : `Deadline: ${assign.deadline ? formatDate(assign.deadline) : "Không có"}`}
                  </p>
                </div>

                <div className="shrink-0 ml-4">
                  {assign.score !== null ? (
                    <span
                      className={cn(
                        "inline-flex items-center justify-center font-medium text-xs py-[2px] px-[8px] rounded-[30px]",
                        colors.backgroundColor,
                        colors.textColor
                      )}
                    >
                      {assign.score}/{assign.maxScore}
                    </span>
                  ) : (
                    <div className="flex flex-col items-end gap-1">
                      <span className="text-sm text-muted-foreground font-medium">--</span>
                      {assign.status === "SUBMITTED" && (
                        <Badge
                          variant="secondary"
                          className="bg-secondary text-secondary-foreground hover:bg-secondary/80 font-normal border-none"
                        >
                          Chờ chấm
                        </Badge>
                      )}
                      {assign.status === "PENDING" && (
                        <Badge
                          variant="outline"
                          className="text-muted-foreground font-normal border-border"
                        >
                          Chưa nộp
                        </Badge>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {assign.feedback && (
                <div className="mt-3 p-4 bg-muted rounded-lg">
                  <p className="text-xs font-semibold text-muted-foreground mb-1 uppercase tracking-wide">
                    Phản hồi:
                  </p>
                  <p className="text-sm text-foreground leading-relaxed">{assign.feedback}</p>
                </div>
              )}
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
