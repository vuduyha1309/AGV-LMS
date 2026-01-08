"use client"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/app/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card"
import { Badge } from "@/app/components/ui/badge"

// 1. Định nghĩa kiểu dữ liệu cho bài tập (Khớp với dữ liệu trả về từ Query)
interface AssignmentData {
  id: string
  title: string
  maxScore: number
  deadline: Date | null
  score: number | null
  status: string // "PENDING" | "SUBMITTED" | "GRADED"
  feedback: string | null
  submittedAt: Date | null
}

// 2. Áp dụng Interface vào Props
interface AssignmentListProps {
  assignments: AssignmentData[]
}

export const AssignmentList = ({ assignments }: AssignmentListProps) => {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-lg">Bài tập & Điểm số</CardTitle>
      </CardHeader>
      <CardContent>
        {assignments.length > 0 ? (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tên bài tập</TableHead>
                <TableHead>Trạng thái</TableHead>
                <TableHead className="text-right">Điểm</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {assignments.map((assignment) => (
                <TableRow key={assignment.id}>
                  <TableCell className="font-medium">
                    {assignment.title}
                    <div className="text-xs text-muted-foreground font-normal mt-0.5">
                      Deadline:{" "}
                      {assignment.deadline
                        ? new Date(assignment.deadline).toLocaleDateString("vi-VN")
                        : "Không có"}
                    </div>
                  </TableCell>
                  <TableCell>
                    {/* Logic hiển thị Badge trạng thái */}
                    {assignment.status === "PENDING" && <Badge variant="outline">Chưa nộp</Badge>}
                    {assignment.status === "SUBMITTED" && (
                      <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 border-none">
                        Đã nộp
                      </Badge>
                    )}
                    {assignment.status === "GRADED" && (
                      <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none">
                        Đã chấm
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-right font-bold">
                    {/* Hiển thị điểm số */}
                    {assignment.score !== null
                      ? `${assignment.score}/${assignment.maxScore}`
                      : "--"}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : (
          <div className="text-center py-6 text-muted-foreground text-sm">Chưa có bài tập nào</div>
        )}
      </CardContent>
    </Card>
  )
}
