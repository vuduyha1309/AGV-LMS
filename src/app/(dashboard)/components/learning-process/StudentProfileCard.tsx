"use client"

import { Card, CardContent } from "@/app/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/app/components/ui/avatar"
import { Separator } from "@/app/components/ui/separator"

interface StudentProfileCardProps {
  student: {
    name: string | null
    email: string
    image: string | null
  }
  stats: {
    totalModules: number
    completedModules: number
  }
}

export const StudentProfileCard = ({ student, stats }: StudentProfileCardProps) => {
  return (
    <Card className="overflow-hidden border-muted">
      <CardContent className="p-0">
        <div className="p-8 text-center bg-card">
          <Avatar className="h-28 w-28 mx-auto mb-4 border-4 border-muted">
            <AvatarImage src={student.image || ""} />
            <AvatarFallback className="text-2xl font-bold text-muted-foreground">
              {student.name?.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <h2 className="font-bold text-xl">{student.name}</h2>
          <p className="text-sm text-muted-foreground">{student.email}</p>
        </div>
        <Separator />
        <div className="grid grid-cols-2 text-center divide-x divide-border">
          <div className="py-4 bg-muted/10">
            <p className="text-2xl font-bold text-primary">{stats.totalModules}</p>
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
              Chương học
            </p>
          </div>
          <div className="py-4 bg-muted/10">
            <p className="text-2xl font-bold text-green-600">{stats.completedModules}</p>
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
              Đã xong
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
