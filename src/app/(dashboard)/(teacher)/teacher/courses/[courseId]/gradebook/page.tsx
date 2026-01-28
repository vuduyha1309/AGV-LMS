"use client"

import { Gradebook } from "@/app/(dashboard)/components/gradebook/Gradebook"
import { useParams } from "next/navigation"

export default function GradebookPage() {
  const params = useParams()
  const courseId = params.courseId as string

  return (
    <Gradebook.Root courseId={courseId}>
      <Gradebook.Header />
      <Gradebook.Stats />
      <Gradebook.List />
    </Gradebook.Root>
  )
}
