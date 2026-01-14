"use client"

import { Card, CardContent } from "@/app/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/app/components/ui/avatar"

interface Props {
  student: { name: string | null; email: string; image: string | null }
  stats: { totalCourses?: number; completedCourses?: number }
}

export const StudentInfoCard = ({ student, stats }: Props) => {
  return (
    <Card className="rounded-[22px] border-none shadow-sm bg-card overflow-hidden">
      <CardContent className="p-0">
        <div className="px-6 pt-8 pb-4 text-center">
          <Avatar className="h-24 w-24 mx-auto mb-4 border-[3px] border-card shadow-sm ring-1 ring-border">
            <AvatarImage src={student.image || ""} />
            <AvatarFallback className="text-xl bg-muted text-muted-foreground">
              {student.name?.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>

          <h2 className="text-lg font-bold text-card-foreground">{student.name}</h2>
          <p className="text-sm text-muted-foreground mt-1">{student.email}</p>
        </div>

        <div className="px-8 pb-8">
          <div className="h-px bg-border w-full my-6" />

          <div className="space-y-4">
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground font-medium">Khóa học đã tham gia:</span>
              <span className="font-bold text-foreground">{stats.totalCourses || 0}</span>
            </div>

            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground font-medium">Khóa học hoàn thành:</span>
              <span className="font-bold text-foreground">{stats.completedCourses || 0}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
