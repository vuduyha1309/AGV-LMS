"use client"

import { GradebookRow } from "@/app/(dashboard)/components/gradebook/GradebookRow"

import { DashboardLoading } from "@/components/shared/loading/DashboardLoading"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { GRADEBOOK_LABELS, GRADEBOOK_TABLE_HEADERS } from "@/lib/constants"
import { GradebookAssignmentResult } from "@/lib/types/course.types"
import { cn } from "@/lib/utils"
import { Search } from "lucide-react"

interface GradebookTableProps {
  assignments: GradebookAssignmentResult[]
  isEmpty: boolean
  isNotFound: boolean
  searchTerm: string
  onSearchChange: (value: string) => void
  onViewDetail?: (assignmentId: string) => void
  isLoading?: boolean
}

export function GradebookTable({
  assignments,
  isEmpty,
  isNotFound,
  searchTerm,
  onSearchChange,
  onViewDetail,
  isLoading,
}: GradebookTableProps) {
  if (isLoading) {
    return <DashboardLoading />
  }
  return (
    <Card className="flex flex-col ring-foreground/10 bg-card text-card-foreground gap-6 overflow-hidden rounded-2xl py-6 text-sm">
      {/* Search Header */}
      <CardHeader className="gap-2 rounded-t-xl px-6 pb-6 border-b">
        <div className="flex items-center justify-between">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder={GRADEBOOK_LABELS.SEARCH_PLACEHOLDER}
              className="pl-10 h-9 bg-input/30 rounded-3xl"
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </div>
          {isLoading && (
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary" />
          )}
        </div>
      </CardHeader>

      <CardContent className={cn("p-0", isLoading && "opacity-50 pointer-events-none")}>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{GRADEBOOK_TABLE_HEADERS.ASSIGNMENT}</TableHead>
              <TableHead>{GRADEBOOK_TABLE_HEADERS.DURATION}</TableHead>
              <TableHead>{GRADEBOOK_TABLE_HEADERS.SUBMISSIONS}</TableHead>
              <TableHead>{GRADEBOOK_TABLE_HEADERS.UN_GRADED}</TableHead>
              <TableHead>{GRADEBOOK_TABLE_HEADERS.AVG_SCORE}</TableHead>
              <TableHead>{GRADEBOOK_TABLE_HEADERS.STATUS}</TableHead>
              <TableHead className="text-right">{GRADEBOOK_TABLE_HEADERS.ACTIONS}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isEmpty && (
              <tr>
                <td colSpan={6} className="p-10 text-center text-muted-foreground">
                  {GRADEBOOK_LABELS.EMPTY_MESSAGE}
                </td>
              </tr>
            )}

            {!isEmpty && isNotFound && (
              <tr>
                <td colSpan={6} className="p-10 text-center text-muted-foreground">
                  {GRADEBOOK_LABELS.NOT_FOUND_MESSAGE(searchTerm)}
                </td>
              </tr>
            )}

            {assignments.map((assignment) => (
              <GradebookRow
                key={assignment.lessonId}
                assignment={assignment}
                onViewDetail={onViewDetail}
              />
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
