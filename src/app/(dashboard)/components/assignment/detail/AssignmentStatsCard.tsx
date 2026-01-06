"use client"

import { ASSIGNMENT_PAGE_ICONS } from "@/lib/constants"

type AssignmentStatsProps = {
  totalEnrolledStudents: number
  submittedCount: number
  averageGrade?: number
}

export function AssignmentStatsCard({
  totalEnrolledStudents,
  submittedCount,
  averageGrade,
}: AssignmentStatsProps) {
  const submissionRate =
    totalEnrolledStudents > 0 ? Math.round((submittedCount / totalEnrolledStudents) * 100) : 0

  const renderStars = (grade: number) => {
    const fullStars = Math.floor(grade / 20)
    return (
      <div className="flex gap-1">
        {[...Array(5)].map((_, i) => (
          <ASSIGNMENT_PAGE_ICONS.STAR
            key={i}
            className={`w-4 h-4 ${
              i < fullStars ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
            }`}
          />
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-black text-gray-400 uppercase tracking-wider mb-3 p-2">
          ASSIGNMENT STATS
        </h3>

        <div className="space-y-2 pb-4 border-t pt-10">
          <p className="text-xs font-black text-gray-400 uppercase tracking-wider">SUBMISSIONS</p>
          <div className="flex items-baseline justify-between">
            <p className="text-xl font-black text-foreground">
              {submittedCount} / {totalEnrolledStudents}
            </p>
            <span className="text-xs font-semibold text-green-600 px-2 bg-green-50 border border-green-100 rounded-lg">
              {submissionRate}% Rate
            </span>
          </div>
        </div>

        {averageGrade !== undefined && (
          <div className="space-y-2 pt-2">
            <p className="text-xs font-semibold text-muted-foreground">AVERAGE GRADE</p>
            <div className="flex items-center justify-between">
              <p className="text-xl font-black text-foreground">{averageGrade.toFixed(1)}%</p>
              {renderStars(averageGrade)}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
