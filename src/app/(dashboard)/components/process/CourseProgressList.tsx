"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { ScrollArea } from "@/components/ui/scroll-area"
import { STUDENT_PROGRESS_UI } from "@/lib/constants/student-progress.constants"
import Image from "next/image"

interface CourseData {
  id: string
  title: string
  progress: number
}

export const CourseProgressList = ({ courses }: { courses: CourseData[] }) => {
  const { COURSES } = STUDENT_PROGRESS_UI

  return (
    <Card className="border shadow-sm h-full bg-card flex flex-col rounded-[22px]">
      <CardHeader className="px-6 pt-6 pb-2">
        <CardTitle className="text-base font-medium text-foreground opacity-90">
          {COURSES.TITLE}
        </CardTitle>
        <p className="text-sm text-muted-foreground">{COURSES.SUBTITLE}</p>
      </CardHeader>

      <CardContent className="p-0 flex-1 min-h-0">
        <ScrollArea className="h-[280px] w-full px-6 pb-6">
          <div className="space-y-6 pt-2">
            {courses.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-10 text-center">
                <div className="relative w-20 h-20 mb-3 opacity-80">
                  <Image src="/Group 62475.svg" alt="No Courses" fill className="object-contain" />
                </div>
                <p className="text-sm text-muted-foreground">{COURSES.EMPTY}</p>
              </div>
            ) : (
              courses.map((course) => (
                <div key={course.id} className="space-y-2">
                  <div className="flex justify-between text-sm min-w-0">
                    <span
                      className="font-medium text-foreground truncate pr-4 max-w-[75%]"
                      title={course.title}
                    >
                      {course.title}
                    </span>
                    <span className="font-bold text-primary shrink-0">{course.progress}%</span>
                  </div>

                  <Progress value={course.progress} className="h-2 bg-muted" />
                </div>
              ))
            )}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
