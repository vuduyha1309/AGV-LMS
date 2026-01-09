"use client"

import { Button } from "@/app/components/ui/button"
import { Progress } from "@/app/components/ui/progress"
import { Play } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

interface Course {
  id: string
  title: string
  imageUrl: string | null
  progress: number
}

export const ContinueLearningList = ({ courses }: { courses: Course[] }) => {
  if (courses.length === 0) return null

  return (
    <div className="mt-6">
      <h3 className="text-base font-bold text-slate-800 mb-3">Tiếp tục học</h3>
      <div className="grid gap-4 md:grid-cols-2">
        {courses.slice(0, 2).map((course) => (
          <div
            key={course.id}
            className="group flex flex-col rounded-xl border bg-white shadow-sm hover:shadow-md transition-all overflow-hidden"
          >
            {/* Ảnh nhỏ gọn hơn (aspect-[2/1]) */}
            <div className="relative aspect-[2/1] w-full overflow-hidden">
              <Image
                src={course.imageUrl || "https://picsum.photos/seed/course/800/400"}
                alt={course.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-2 left-3">
                <span className="bg-blue-600 text-white text-[10px] px-2 py-0.5 rounded-full font-medium">
                  Đang học
                </span>
              </div>
            </div>

            <div className="p-4 flex flex-col flex-1">
              <h4 className="font-semibold text-sm line-clamp-1 mb-3" title={course.title}>
                {course.title}
              </h4>

              <div className="mt-auto">
                <div className="flex items-center justify-between text-[11px] text-muted-foreground mb-1.5">
                  <span>Tiến độ</span>
                  <span className="font-bold text-slate-700">{Math.round(course.progress)}%</span>
                </div>
                <Progress value={course.progress} className="h-1.5 mb-3" />

                <Button
                  asChild
                  size="sm"
                  className="w-full h-8 text-xs rounded-lg bg-blue-600 hover:bg-blue-700"
                >
                  <Link href={`/courses/${course.id}/learn`} className="flex items-center gap-1">
                    <Play className="w-3 h-3 fill-current" /> Tiếp tục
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
