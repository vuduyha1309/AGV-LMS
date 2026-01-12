"use client"

import { Button } from "@/app/components/ui/button"
import { Progress } from "@/app/components/ui/progress"
import { Play } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { Route } from "next"

interface Course {
  id: string
  title: string
  imageUrl: string | null
  progress: number
}

export const ContinueLearningList = ({ courses }: { courses: Course[] }) => {
  if (courses.length === 0) return null

  return (
    <div className="mt-6 space-y-4">
      <h3 className="text-lg font-bold text-foreground">Tiếp tục học</h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6">
        {courses.slice(0, 2).map((course) => (
          <div
            key={course.id}
            className="group flex flex-col h-full rounded-xl border border-border bg-card text-card-foreground shadow-sm hover:shadow-md transition-all overflow-hidden"
          >
            <div className="relative aspect-video w-full overflow-hidden">
              <Image
                src={course.imageUrl || "https://picsum.photos/seed/course/800/400"}
                alt={course.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-3 left-4">
                <span className="bg-primary text-primary-foreground text-[10px] px-2.5 py-1 rounded-full font-medium shadow-sm">
                  Đang học
                </span>
              </div>
            </div>

            <div className="p-6 flex flex-col flex-1 gap-4">
              <h4
                className="font-semibold text-base text-card-foreground line-clamp-2 leading-tight"
                title={course.title}
              >
                {course.title}
              </h4>

              <div className="mt-auto space-y-3">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>Đã hoàn thành</span>
                    <span className="font-bold text-foreground">
                      {Math.round(course.progress)}%
                    </span>
                  </div>
                  <Progress value={course.progress} className="h-2" />
                </div>

                <Button
                  asChild
                  size="sm"
                  className="w-full h-9 text-xs font-medium rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors shadow-sm"
                >
                  <Link
                    href={`/courses/${course.id}/learn` as Route}
                    className="flex items-center gap-2 justify-center"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    Tiếp tục vào học
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
