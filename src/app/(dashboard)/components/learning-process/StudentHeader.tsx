"use client"

import { Badge } from "@/app/components/ui/badge"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/app/components/ui/breadcrumb"

interface StudentHeaderProps {
  name: string
  course: string
}

export const StudentHeader = ({ name, course }: StudentHeaderProps) => {
  return (
    <div className="space-y-4 mb-6">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/teacher/students">Sinh viên</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{name}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <div className="flex justify-between items-center">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight">{name}</h1>
          <p className="text-muted-foreground text-sm">Khóa học: {course}</p>
        </div>
        <Badge
          variant="outline"
          className="px-3 py-1 bg-background border-green-200 text-green-700"
        >
          Trạng thái: Đang học
        </Badge>
      </div>
    </div>
  )
}
