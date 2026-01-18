"use client"

import { Badge } from "@/app/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card"
import { STUDENT_COURSE_CARD_LABELS } from "@/lib/constants"
import { formatTimeAgo } from "@/lib/helpers/time-format"
import { EnrolledCourse } from "@/lib/types/course.types"
import { Clock, PlayCircle } from "lucide-react"
import Image from "next/image"
import { useRouter } from "next/navigation"

interface StudentCourseCardProps {
  course: EnrolledCourse
}

export function StudentCourseCard({ course }: StudentCourseCardProps) {
  const router = useRouter()
  const imageUrl = course.imageUrl || "https://picsum.photos/400/225?random=1"
  const handleClick = () => {
    router.push(`/student/courses/${course.courseId}`)
  }

  return (
    <Card
      className="group overflow-hidden flex flex-col hover:shadow-xl transition-shadow duration-300 cursor-pointer py-0"
      onClick={handleClick}
    >
      {/* Image Section */}
      <div className="aspect-video w-full relative">
        <Image
          src={imageUrl}
          alt={course.title}
          width={320}
          height={180}
          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center">
          <Badge className="h-5 bg-primary/90 backdrop-blur-sm border-none text-primary-foreground">
            {course.lessonCount} {STUDENT_COURSE_CARD_LABELS.LESSONS}
          </Badge>
          <div className="h-8 w-8 rounded-full bg-background/20 backdrop-blur-md flex items-center justify-center border border-background/20">
            <PlayCircle className="h-5 w-5 text-primary-foreground" />
          </div>
        </div>
      </div>

      {/* Header */}
      <CardHeader className="p-4 space-y-1">
        <CardTitle className="text-lg line-clamp-1 group-hover:text-primary transition-colors">
          {course.title}
        </CardTitle>
        <p className="text-xs text-muted-foreground line-clamp-2">{course.description}</p>
      </CardHeader>

      {/* Content */}
      <CardContent className="p-4 pt-0 mt-auto">
        {/* Progress Bar */}
        <div className="pt-4 border-t">
          <div className="flex justify-between text-[10px] uppercase font-bold text-muted-foreground mb-1.5">
            <span>{STUDENT_COURSE_CARD_LABELS.PROGRESS_LABEL}</span>
            <span className="text-foreground">{course.progress}%</span>
          </div>
          <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-primary transition-[width] duration-700 ease-out"
              style={{ width: `${course.progress}%` }}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="mt-4 flex items-center text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {STUDENT_COURSE_CARD_LABELS.LAST_UPDATED} {formatTimeAgo(course.lastActiveAt)}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
