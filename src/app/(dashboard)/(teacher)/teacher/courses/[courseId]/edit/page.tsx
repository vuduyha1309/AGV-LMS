"use client"

import { CourseEditForm } from "@/app/(dashboard)/components/course-form/CourseEditForm"
import { useParams } from "next/navigation"

export default function EditCoursePage() {
  const params = useParams()
  const courseId = params.courseId as string

  return <CourseEditForm courseId={courseId} />
}
